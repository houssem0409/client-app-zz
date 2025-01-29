import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, Pressable , Animated } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { addAddress } from "../../services/User.service";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import ModalNotification from "./ModalNotification";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import Geocoder from "react-native-geocoding";
import { throttle } from 'lodash'; // Ensure lodash is installed

import AppButton from "../Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Polygon } from "react-native-maps";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import ModalNotificationError from "./ModalNotificationError";
import PinCurrent from "./../../assets/CurrentLocation.svg";
const ModalAddAddress = ({
  setModelHiddenAddAddress,
  setListAddresses,
  listAddresses,
}) => {
  const [address, setAddress] = useState("");
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const mapRef = useRef(null);
  const ref = useRef<any>();
  const store = useStore() as Store;
  const [btnSave, setBtnSave] = useState<boolean>(true);
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;

  // Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");
  const [region, setRegion] = useState({
    latitude: 35.825603,
    longitude: 10.608395,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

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
      })
      .finally(() => {});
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
    
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    if (listAddresses?.length > 0) {
      if (!isLocationInTunisia(region?.latitude, region?.longitude)) {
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
          if (response.status == 500) {
            setScreenRedirection("Home");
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
          console.log(error);
        })
        .finally(() => {
          setModelHiddenAddAddress(false);
        });
    } else {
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
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          setModelHiddenAddAddress(false);
        });
    }
  };
  const getAddressFromApi = () => {
    return fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${region?.latitude},${region?.longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`,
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
    getAddressFromApi()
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

    return;
  }, [region]);

  const state = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  
  useEffect(() => {
    if (showSuccess) {
      setInterval(() => {
        setShowSuccess(false);
      }, 4000);
    }
  }, [showSuccess]);

  useEffect(() => {
    if (!isLocationInTunisia(region?.latitude, region?.longitude)) {
      setBtnSave(false);
    } else {
      setBtnSave(true);
    }
  }, [region?.latitude, region?.longitude]);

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

  const animatedValue = useRef(new Animated.Value(0)).current; // Initial animated value

  // Throttled function to update the pin position
  const throttledUpdatePinPosition = throttle((region) => {
    // Animate the marker movement
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 300, // Duration for the animation
      useNativeDriver: true,
    }).start();

    setRegion({
      latitude: region.latitude,
      longitude: region.longitude,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });
  }, 100); // Adjust the delay as necessary

  // Use the throttled function in the event handler
  const onRegionChange = (region) => {
    throttledUpdatePinPosition(region);
  };

  // Interpolate the animated value to get the marker's animated position

  useEffect(() => {
    // Reset animated value on position change
    animatedValue.setValue(0);
  }, [region]);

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
                initialRegion={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                  latitudeDelta: 0.0922,
                  longitudeDelta: 0.0421,
                }}
                onRegionChange={onRegionChange} // Update pin position while dragging
                showsUserLocation={true} // Optional: s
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

                <Marker
                  coordinate={{
                    latitude: region.latitude,
                    longitude: region.longitude,
                  }}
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
              <Pressable
                style={styles.currentBtn}
                onPress={() => zoomToCurrentLocation()}
              >
                <PinCurrent />
              </Pressable>
            </View>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-between",
                alignSelf: "center",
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
