import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { addAddress } from "../../services/User.service";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import ModalNotification from "./ModalNotification";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import Geocoder from "react-native-geocoding";
import IconClose from "react-native-vector-icons/AntDesign";
import AppButton from "../Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Polygon } from "react-native-maps";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import ModalNotificationError from "./ModalNotificationError";
import { getAddressFromApi } from "../../utils";
import AnimatedLottieView from "lottie-react-native";
import * as Location from "expo-location"; // If using Expo

const ModalAddAddress = ({
  setModelHiddenAddAddress,
  setListAddresses,
  listAddresses,
}) => {
  const [address, setAddress] = useState("");
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const mapRef = useRef(null);
  const ref = useRef<any>();
  const store = useStore() as Store;
  const [btnSave, setBtnSave] = useState<boolean>(true);
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;

  Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");
  const [region, setRegion] = useState({
    latitude: 35.825603,
    longitude: 10.608395,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [myLocation, setMyLocation] = useState({
    latitude: 35.825603,
    longitude: 10.608395,
  });
  const coords = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );

  const handleSelect = async (data) => {
    Geocoder.from(data.description)
      .then((response) => {
        const { lat, lng } = response.results[0].geometry.location;
        setRegion({
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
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

    if (listAddresses.length > 0) {
      if (!isLocationInTunisia(region.latitude, region.longitude)) {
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
              latitude: region.latitude,
              longtitude: region.longitude,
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
          if (response.success) {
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
      setLoading(true);

      const token = await getFromSecureStorage("token");
      if (!isLocationInTunisia(region.latitude, region.longitude)) {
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
              latitude: region.latitude,
              longtitude: region.longitude,
            },
          ],
        },
        token
      )
        .then((response) => {
          if (response.status == 500) {
            setLoading(false);

            setScreenRedirection("Home");
            setNetworkError(true);
            return;
          }
          if (response.success) {
            const selected = {
              name: address,
              isSelected: true,
              latitude: region.latitude,
              longtitude: region.longitude,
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
          setModelHiddenAddAddress(false);
        })
        .catch((error) => {
          setLoading(false);
          console.log(error);
        });
    }
  };

  useEffect(() => {
    getAddressFromApi(region.latitude, region.longitude)
      .then((result: any) => {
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
  }, [region?.latitude, region?.longitude]);

  const handleClearInput = () => {
    ref.current?.clear();
  };

  useEffect(() => {
    if (showSuccess) {
      setTimeout(() => {
        setShowSuccess(false);
      }, 4000);
    }
  }, [showSuccess]);

  useEffect(() => {
    const fetchLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        return;
      }

      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 10000,
          distanceInterval: 10,
        },
        (newLocation) => {
          const { latitude, longitude } = newLocation.coords;
          setMyLocation({ latitude, longitude });
        }
      );

      return () => subscription.remove();
    };

    fetchLocation();
  }, []);

  useEffect(() => {
    if (!isLocationInTunisia(region?.latitude, region?.longitude)) {
      setBtnSave(false);
    } else {
      setBtnSave(true);
    }
  }, [region?.latitude, region?.longitude]);

  return (
    <View testID="ModalbackgroundTouch-edit-address-test-id">
      {showSuccess && (
        <ModalNotification
          title="success"
          message="address addded successfuly ! "
          setShowSuccess={setShowSuccess}
        />
      )}
      {showError && (
        <ModalNotificationError
          title="Ouups"
          message="Veillez selectionner une adresse "
          setShowError={setShowError}
        />
      )}

      <View style={styles.highContainer}>
        <View style={{ height: 40, marginBottom: 10 }}>
          <View style={{ alignSelf: "center" }}>
            <AppText fontSize={18} fontWeight={600}>
              Ajouter une addresse
            </AppText>
          </View>
        </View>

        <View style={[styles.container]}>
          <View
            testID="container-add-address-test-id"
            style={styles.modalWrapper}
          >
            <View
              style={{
                width: "100%",
                alignSelf: "center",
                position: "absolute",
                justifyContent: "center",
                zIndex: 2,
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
                {!btnSave ? (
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
                <View style={{ width: "100%", justifyContent: "center" }}>
                  <GooglePlacesAutocomplete
                    ref={ref}
                    styles={{
                      textInput: {
                        height: "100%",
                        color: "#5d5d5d",
                        fontSize: 16,
                        width: 10,
                        backgroundColor: "#FDFDFD",
                      },
                      predefinedPlacesDescription: {
                        color: "#1faadb",
                      },
                    }}
                    isRowScrollable
                    placeholder="Search"
                    onPress={(data = null) => {
                      handleSelect(data);
                      setAddress(data.description);
                    }}
                    query={{
                      key: "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4",
                      language: "fr",
                    }}
                    textInputProps={{
                      editable: false, // This disables the input field
                    }}
                  />
                </View>
              </View>
            </View>

            <View style={styles.mapWrapper}>
              <MapView
                style={styles.map}
                ref={mapRef}
                region={region}
                onRegionChangeComplete={(newRegion) => {
                  setRegion(newRegion);
                  mapRef.current.animateToRegion(newRegion, 500);
                }}
              >
                <Marker coordinate={myLocation} title="My Location">
                  <View style={styles.myLocationMarker}>
                    <View style={styles.myLocationShadow} />
                    <View style={styles.myLocationCircle} />
                  </View>
                </Marker>
                <Marker
                  coordinate={{
                    latitude: region.latitude,
                    longitude: region.longitude,
                  }}
                  // draggable
                  // onDragEnd={(e) => {
                  //   mapRef.current.animateToRegion(
                  //     {
                  //       latitude: e.nativeEvent.coordinate?.latitude,
                  //       longitude: e.nativeEvent.coordinate?.longitude,
                  //       latitudeDelta: 0.0922,
                  //       longitudeDelta: 0.0421,
                  //     },
                  //     500
                  //   );
                  //   setRegion({
                  //     latitude: e.nativeEvent.coordinate?.latitude,
                  //     longitude: e.nativeEvent.coordinate?.longitude,
                  //     latitudeDelta: 0.0922,
                  //     longitudeDelta: 0.0421,
                  //   });
                  // }}
                />
                <Polygon
                  coordinates={[
                    { latitude: 35.725603, longitude: 10.788 },
                    { latitude: 35.725603, longitude: 10.4288 },
                    { latitude: 35.995603, longitude: 10.4288 },
                    { latitude: 35.995603, longitude: 10.788 },
                  ]}
                  fillColor="rgba(0, 200, 0, 0.1)"
                />
              </MapView>
            </View>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-between",
                alignSelf: "center",
              }}
            >
              {loading ? (
                <></>
              ) : (
                <AppButton
                  onPress={() => setModelHiddenAddAddress(false)}
                  title="Annuler"
                  style={styles.btnCancelPressable}
                  fontSize={16}
                  fontWeigth={600}
                  textColor={themeColors.TextColor}
                />
              )}

              {loading ? (
                <AnimatedLottieView
                  source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                  autoPlay
                  loop
                  style={styles.animation}
                />
              ) : (
                <AppButton
                  disabled={!btnSave}
                  onPress={() => submitAddress()}
                  title="Sauvegarder"
                  style={[
                    btnSave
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
                  textColor={btnSave ? themeColors.whiteColor : "#ACABAB"}
                />
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 9,
  },
  mapWrapper: {
    height: "100%",
    width: "100%",
    alignSelf: "center",
    marginTop: 90,
    borderRadius: 9,
    overflow: "hidden",
  },
  modalWrapper: { height: "70%", width: "100%" },
  addressText: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 18,
    marginBottom: 5,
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

  input: {
    height: 65,
    width: "90%",
    alignSelf: "center",
    borderColor: themeColors.grayBorderInput,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 10,
    textAlign: "left",
    paddingLeft: 10,
  },
  container: {
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "85%",
  },

  highContainer: {
    marginTop: "15%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "95%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
  animation: {
    alignSelf: "center",
    width: "30%",
    height: "40%",
    justifyContent: "center",
  },
  myLocationMarker: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "red",
  },
  myLocationCircle: {
    backgroundColor: "#4A89F3",
    width: 40,
    height: 40,
    borderRadius: 16,
    position: "absolute",
  },
  myLocationShadow: {
    backgroundColor: "blue",
    width: 18,
    height: 18,
    borderRadius: 9,
    position: "absolute",
    shadowColor: "rgba(74, 137, 243, 0.2)",
    shadowOffset: {
      width: -2,
      height: 2,
    },
    shadowOpacity: 0.28,
    shadowRadius: 6,

    elevation: 6,
  },
});

export default ModalAddAddress;
