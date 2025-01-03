import React, { useRef, useState, useEffect } from "react";
import { View, StyleSheet, Animated, Pressable } from "react-native";
import MapView, { Marker, Polygon } from "react-native-maps";
import { throttle } from "lodash"; // Ensure lodash is installed
import { useSelector, useStore } from "react-redux";
import PinCurrent from "./../../assets/CurrentLocation.svg";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { addAddress } from "../../services/User.service";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import { Store } from "redux";
import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/Ionicons";
import AppButton from "../Buttons/AppButton";
import { themeColors } from "../../utils/Theme/Colors";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import AnimatedLottieView from "lottie-react-native";
import {
  findClosestStore,
  generateCirclePoints,
  getTheNearestStoreFix,
} from "../../utils";
import PinStore from "./../../assets/PinStore.svg";
import { getDistance } from "geolib";

const ModalAddAddress = ({
  setModelHiddenAddAddress,
  setListAddresses,
  listAddresses,
}: any) => {
  const state = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const [pinPosition, setPinPosition] = useState({
    latitude: state?.latitude,
    longitude: state?.longtitude,
  });

  const [address, setAddress] = useState("");
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const mapRef = useRef(null);
  const ref = useRef<any>();
  const animatedValue = useRef(new Animated.Value(0)).current; // Initial animated value
  const [btnSave, setBtnSave] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [currentRadiusInMeter, setCurrentRadiusInMeter] = useState(0);
  const store = useStore() as Store;

  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  // Throttled function to update the pin position
  const throttledUpdatePinPosition = throttle((region) => {
    // Animate the marker movement
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 300, // Duration for the animation
      useNativeDriver: true,
    }).start();

    setPinPosition({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  }, 100); // Adjust the delay as necessary

  // Use the throttled function in the event handler
  const onRegionChange = (region) => {
    throttledUpdatePinPosition(region);
  };

  useEffect(() => {
    // Reset animated value on position change
    animatedValue.setValue(0);
  }, [pinPosition]);
  function isLocationInTunisia(latitude, longitude) {
    const tunisiaBounds = {
      minLatitude: 35.725603,
      maxLatitude: 35.995603,
      minLongitude: 10.4288,
      maxLongitude: 10.7288,
    };

    if (
      latitude >= tunisiaBounds.minLatitude &&
      latitude <= tunisiaBounds.maxLatitude &&
      longitude >= tunisiaBounds.minLongitude &&
      longitude <= tunisiaBounds.maxLongitude
    ) {
      return true;
    }

    return false;
  }

  const submitAddress = async () => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    if (listAddresses?.length > 0) {
      if (!isLocationInTunisia(pinPosition?.latitude, pinPosition?.longitude)) {
        setShowError(true);

        return;
      }

      addAddress(
        {
          phoneNumber: phone,
          adresses: [
            {
              name: address,
              isSelected: false,
              latitude: pinPosition.latitude,
              longtitude: pinPosition.longitude,
            },
          ],
        },
        token
      )
        .then((response) => {
          setLoading(false);

          if (response.status == 500) {
            // setScreenRedirection("Home");
            setNetworkError(true);
            return;
          }
          if (!response?.success) {
            return;
          }
          if (response?.success) {
            setShowSuccess(true);
            setListAddresses(response?.content?.address);
          } else {
            setShowError(true);
          }
        })
        .catch((error) => {
          setLoading(false);

          console.log(error);
        })
        .finally(() => {
          setModelHiddenAddAddress(false);
        });
    } else {
      const token = await getFromSecureStorage("token");
      if (!isLocationInTunisia(pinPosition.latitude, pinPosition.longitude)) {
        setShowError(true);
        return;
      }
      addAddress(
        {
          phoneNumber: phone,
          adresses: [
            {
              name: address,
              isSelected: true,
              latitude: pinPosition.latitude,
              longtitude: pinPosition.longitude,
            },
          ],
        },
        token
      )
        .then((response) => {
          setLoading(false);

          if (response.status == 500) {
            setScreenRedirection("Home");
            setNetworkError(true);
            return;
          }
          if (!response?.success) {
            return;
          }
          if (response?.success) {
            const selected = {
              name: address,
              isSelected: true,
              latitude: pinPosition.latitude,
              longtitude: pinPosition.longitude,
            };
            setShowSuccess(true);
            try {
              store.dispatch({
                type: "addressSlice/setAddress",
                payload: {
                  selected,
                },
              });
            } catch (error) {
              console.log("error redux store", error);
            }

            setListAddresses(response?.content?.address);
          } else {
            setShowError(true);
          }
        })
        .catch((error) => {
          setLoading(false);

          console.log(error);
        })
        .finally(() => {
          setModelHiddenAddAddress(false);
        });
    }
  };
  const getAddressFromApi = (latitude, longitude) => {
    return fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`,
      {
        method: "GET",
      }
    )
      .then((response) => {
        const result = response.json();

        return result;
      })
      .catch((err) => {
        return err;
      })
      .finally(() => {});
  };

  useEffect(() => {
    if (showSuccess) {
      setInterval(() => {
        setShowSuccess(false);
      }, 4000);
    }
  }, [showSuccess]);
  const generateAddress = () => {
    getAddressFromApi(pinPosition?.latitude, pinPosition?.longitude)
      .then((result) => {
        if (result) {
          setAddress(result.results[0].formatted_address.substring(1, 45));
          ref.current?.setAddressText(
            result.results[0].formatted_address.substring(1, 45)
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getAddressFromApi(state?.latitude, state?.longtitude)
      .then((result) => {
        if (result) {
          setAddress(result.results[0].formatted_address.substring(1, 45));
          ref.current?.setAddressText(
            result.results[0].formatted_address.substring(1, 45)
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (!isLocationInTunisia(pinPosition?.latitude, pinPosition?.longitude)) {
      setBtnSave(false);
    } else {
      setBtnSave(true);
    }
  }, [pinPosition?.latitude, pinPosition?.longitude]);
  // Function to zoom in on the current location
  const zoomToCurrentLocation = () => {
    if (!Boolean(state?.latitude) || !Boolean(state?.longtitude)) {
      return;
    }
    if (mapRef.current) {
      // Replace these coordinates with the user's current location
      const currentLocation = {
        latitude: state?.latitude,
        longitude: state?.longtitude,
        latitudeDelta: 0.01, // Zoom level
        longitudeDelta: 0.01,
      };
      mapRef.current.animateToRegion(currentLocation, 1000); // Animate the map
    }
  };

  const stores : any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.allStores]; // Creates a new array
  });

  const colors = [
    { fill: "rgba(255, 99, 132, 0.2)", stroke: "rgba(255, 99, 132, 0.5)" }, // Red
    { fill: "rgba(54, 162, 235, 0.2)", stroke: "rgba(54, 162, 235, 0.5)" }, // Blue
    { fill: "rgba(75, 192, 192, 0.2)", stroke: "rgba(75, 192, 192, 0.5)" }, // Green
    { fill: "rgba(153, 102, 255, 0.2)", stroke: "rgba(153, 102, 255, 0.5)" }, // Purple
    { fill: "rgba(255, 159, 64, 0.2)", stroke: "rgba(255, 159, 64, 0.5)" }, // Orange
  ];

  const isPinWithinAnyCenter = (pinCoords, centerPositions, radiusInMeters) => {
    return centerPositions?.some((center) => {
      const distance = getDistance(
        { latitude: pinCoords.latitude, longitude: pinCoords.longitude },
        { latitude: center.latitude, longitude: center.longitude }
      );
      return distance <= radiusInMeters * 1000;
    });
  };

  const coordsStores = stores?.map((cStore) => ({
    latitude: cStore?.adresses?.latitude,
    longitude: cStore?.adresses?.longtitude,
  }));

  const generateRandomColor = (index) => {
    const random255 = () => Math.floor(index * 256);
    return {
      fill: `rgba(${random255()}, ${random255()}, ${random255()}, 0.2)`,
      stroke: `rgba(${random255()}, ${random255()}, ${random255()}, 0.5)`,
    };
  };

  useEffect(() => {
    const closest = findClosestStore(pinPosition, stores);
    const maxRange = closest?.deliveryFees.reduce((max, item) => {
      return item.maxRange > max ? item.maxRange : max;
    }, 0);
    setCurrentRadiusInMeter(maxRange);
  }, [pinPosition]);

  // Generate a color for each store based on the number of stores
  const storeColors = stores?.map((store, index) => generateRandomColor(index));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ width: "20%", alignItems: "flex-start", padding: 5 }}>
          <IconClose
            name="chevron-back"
            size={22}
            onPress={() => setModelHiddenAddAddress(false)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          />
        </View>
        <View>
          <AppText>Ajouter une adresse</AppText>
        </View>

        <View style={{ width: "20%" }} />
      </View>
      <View
        style={{
          height: "15%",
          width: "100%",
          backgroundColor: "#fff",
          padding: 5,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <AppText
            fontSize={16}
            fontWeight={400}
            style={{ textAlign: "left", marginBottom: 5 }}
          >
            Adresse{" "}
          </AppText>
          {!isPinWithinAnyCenter(
            pinPosition,
            coordsStores,
            currentRadiusInMeter
          ) ? (
            <AppText color="#CD4444">Hors zone</AppText>
          ) : (
            <></>
          )}
        </View>

        <View
          style={[
            btnSave
              ? {
                  flexDirection: "row",
                  borderWidth: 2,
                  borderRadius: 9,
                  borderColor: "#F5F5F5",
                }
              : {
                  flexDirection: "row",
                  borderWidth: 2,
                  borderRadius: 9,
                  borderColor: "#CD4444",
                },
          ]}
        >
          <View
            style={{
              width: "100%",
              justifyContent: "center",
              height: 40,
              padding: 5,
            }}
          >
            <AppText>{address}</AppText>
          </View>
        </View>
      </View>

      <MapView
        style={styles.map}
        ref={mapRef}
        initialRegion={{
          latitude: pinPosition.latitude,
          longitude: pinPosition.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        mapType="terrain" // Change map type here
        onRegionChange={onRegionChange} // Update pin position while dragging
        onRegionChangeComplete={() => generateAddress()}
        showsUserLocation={true} // Optional: show user location if needed
      >
        {Boolean(state?.latitude) && Boolean(state?.longtitude) ? (
          <Marker
            coordinate={{
              latitude: Number(state?.latitude),
              longitude: Number(state?.longtitude),
            }}
          >
            <View
              style={{
                height: 50,
                width: 50,
                alignSelf: "center",
                justifyContent: "center",
              }}
            >
              <PinCurrent fontSize={32} />
            </View>
          </Marker>
        ) : (
          <></>
        )}

        <Marker coordinate={pinPosition} />

        {stores?.length > 0 ? (
          stores?.map((cStore, index) => {
            const color = storeColors[index];
            const maxRange = cStore?.deliveryFees.reduce((max, item) => {
              return item.maxRange > max ? item.maxRange : max;
            }, 0);

            return (
              <>
                <Marker
                  key={index}
                  coordinate={{
                    latitude: cStore?.adresses?.latitude,
                    longitude: cStore?.adresses?.longtitude,
                  }}
                  title={cStore?.adresses?.name}
                  description={cStore?.adresses?.name}
                  pinColor="green"
                >
                  <View
                    style={{
                      height: 50,
                      width: 50,
                      alignSelf: "center",
                      justifyContent: "center",
                    }}
                  >
                    <PinStore fontSize={12} />
                  </View>
                </Marker>
                <Polygon
                  coordinates={generateCirclePoints(
                    {
                      latitude: cStore?.adresses?.latitude,
                      longitude: cStore?.adresses?.longtitude,
                    },
                    maxRange ? maxRange * 1000 : 3000
                  )} // 3 km radius
                  fillColor={color.fill}
                  strokeColor={color.stroke}
                  strokeWidth={2}
                />
              </>
            );
          })
        ) : (
          <></>
        )}
        <Pressable
          style={styles.currentBtn}
          onPress={() => zoomToCurrentLocation()}
        >
          <PinCurrent />
        </Pressable>
      </MapView>
      {loading ? (
        <View
          style={{
            width: "100%",
            justifyContent: "center",
            alignSelf: "center",
            height: "15%",
            padding: 10,
            backgroundColor: "#fff",
          }}
        >
          <AnimatedLottieView
            source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={styles.loadingAnimation}
          />
        </View>
      ) : (
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            justifyContent: "space-between",
            alignSelf: "center",
            height: "15%",
            padding: 10,
            backgroundColor: "#fff",
          }}
        >
          <AppButton
            onPress={() => setModelHiddenAddAddress(false)}
            title="Annuler"
            style={styles.btnCancelPressable}
            fontSize={16}
            fontWeigth={600}
            textColor={themeColors.TextColor}
          />
          <AppButton
            disabled={
              !isPinWithinAnyCenter(
                pinPosition,
                coordsStores,
                currentRadiusInMeter
              )
            }
            onPress={() => submitAddress()}
            title="Sauvegarder"
            style={[
              isPinWithinAnyCenter(
                pinPosition,
                coordsStores,
                currentRadiusInMeter
              )
                ? {
                    backgroundColor: themeColors.btnGreen,
                    borderColor: themeColors.btnGreen,
                    borderWidth: 2,
                  }
                : { backgroundColor: "#EAEAEA" },
              styles.btnSavePressable,
            ]}
            fontSize={16}
            fontWeigth={600}
            textColor={
              isPinWithinAnyCenter(
                pinPosition,
                coordsStores,
                currentRadiusInMeter
              )
                ? themeColors.whiteColor
                : "#ACABAB"
            }
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingAnimation: {
    alignSelf: "center",
    width: "50%",
    height: "60%",
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    height: "5%",
    width: "100%",
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footer: {
    height: "15%",
    width: "100%",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    // backgroundColor: themeColors.btnGreen,
    bottom: 0,
    borderRadius: 9,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 15,
    width: "49%",
    height: WINDOW_HEIGHT * 0.075,
  },
  btnCancelPressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.whiteColor,
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.cancelOrder,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    width: "49%",
    height: WINDOW_HEIGHT * 0.075,
  },
  currentBtn: {
    position: "absolute",
    bottom: 20, // Distance from the bottom of the map
    right: 20, // Distance from the right edge of the map
    height: 50, // Adjust as needed
    width: 50, // Adjust as needed
    borderRadius: 25, // Makes the button circular
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: themeColors.btnGreen, // Add a background color for visibility
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, // Adds elevation for Android shadow effect
  },
});

export default ModalAddAddress;
