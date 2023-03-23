import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useSelector } from "react-redux";
import { addAddress } from "../../services/User.service";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import ModalNotification from "./ModalNotification";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import Geocoder from "react-native-geocoding";
import { Icon } from "react-native-vector-icons/Icon";
import IconClose from "react-native-vector-icons/AntDesign";
import Spinner from "react-native-loading-spinner-overlay/lib";
import AppButton from "../Buttons/AppButton";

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

  Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");
  const [region, setRegion] = useState({
    latitude: 35.825603,
    longitude: 10.608395,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const handleSelect = async (data, details) => {
    setLoading(true);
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
      .finally(() => {
        setLoading(false);
      });
  };

  const submitAddress = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    if (listAddresses.length > 0) {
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
          if (response.success) {
            setShowSuccess(true);
            setListAddresses(response?.content?.address);
          } else {
            setShowError(true);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      const token = await getFromSecureStorage("token");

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
          if (response.success) {
            setShowSuccess(true);

            setListAddresses(response?.content?.address);
          } else {
            setShowError(true);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };
  const getAddressFromApi = () => {
    setLoading(true);
    return fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${region.latitude},${region.longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`,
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
      .finally(() => {
        setLoading(false);
      });
  };

  const state = useSelector((state: any) => state?.entities.locationSlice.user);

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
        console.log("====================================");
        console.log(error);
        console.log("====================================");
      });

    return;
  }, [region]);
  const handleClearInput = () => {
    ref.current?.clear();
  };

  useEffect(() => {
    if (showSuccess) {
      setInterval(() => {
        setShowSuccess(false);
      }, 4000);
    }
  }, [showSuccess]);

  const errorMessage = () => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          unable to add address
        </AppText>
      </View>
    );
  };

  return (
    <View
      testID="ModalbackgroundTouch-edit-address-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <Spinner
        visible={loading}
        textContent={"Loading..."}
        textStyle={styles.spinnerTextStyle}
      />
      {showSuccess && (
        <ModalNotification
          title="address addded successfuly ! "
          setShowSuccess={setShowSuccess}
        />
      )}
      {showError && errorMessage()}

      <View style={styles.highContainer}>
        <View style={{ alignSelf: "flex-end", height: "5%" }}>
          <Pressable onPress={() => setModelHiddenAddAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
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
                justifyContent: "flex-start",
                zIndex: 2,
              }}
            >
              <Text style={styles.addressText}>Address </Text>
              <View
                style={{
                  flexDirection: "row",
                  borderWidth: 2,
                  borderRadius: 6,
                  borderColor: "#A5A5A5",
                }}
              >
                <GooglePlacesAutocomplete
                  ref={ref}
                  styles={{
                    textInput: {
                      height: 38,
                      color: "#5d5d5d",
                      fontSize: 16,
                    },
                    predefinedPlacesDescription: {
                      color: "#1faadb",
                    },
                  }}
                  placeholder="Search"
                  onPress={(data, details = null) => {
                    handleSelect(data, details);
                    setAddress(data.description);
                  }}
                  query={{
                    key: "AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4",
                    language: "fr",
                  }}
                />
                <IconClose
                  name="close"
                  size={14}
                  style={{ alignSelf: "flex-start", marginTop: 12 }}
                  onPress={() => handleClearInput()}
                />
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
                <Marker
                  coordinate={{
                    latitude: region.latitude,
                    longitude: region.longitude,
                  }}
                />
              </MapView>

              {/* <Pressable
                testID="btn-save-add-address-test-id"
                style={styles.btnSavePressable}
                onPress={() => submitAddress()}
                >
                <Text style={styles.btnSaveText}>Save</Text>
              </Pressable> */}
            </View>
            <AppButton
              title="Sauvegarder"
              style={styles.btnSavePressable}
              fontSize={20}
              fontWeigth={700}
              textColor={themeColors.whiteColor}


            />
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
    borderRadius: 16,
  },
  mapWrapper: {
    height: "90%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
    marginTop: 90,
  },
  modalWrapper: { height: "50%", width: "100%" },
  addressText: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 18,
    marginBottom: 5,
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,
    borderRadius: 6,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
    width : "100%",
  },
  btnSaveText: {
    fontSize: 20,
    fontWeight: "700",
    color: themeColors.whiteColor,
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
    marginTop: "30%",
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
});

export default ModalAddAddress;
