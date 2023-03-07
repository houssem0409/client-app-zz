import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import IconPencil from "react-native-vector-icons/Feather";

import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import AppSwitch from "../Buttons/AppSwitchButton";
import { isAuthenticated } from "../../utils";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";

import * as Location from "expo-location";
import { useStore } from "react-redux";
import { Store } from "redux";

const HomeHead = ({ setModelHiddenAddress }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [selectedAddress, setSelectedAddress] = useState<any>([]);

  const [locationState, setStateLocation] = useState<any>(null);
  const store = useStore() as Store;
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const delivery = "Delivery";
  const pickup = "Pickup";
  const location = useSelector(
    (state: any) => state.entities.locationSlice.user
  );
  console.log(location);
  
  const getAddressFromApi = async (latitude: any, longitude: any) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`
      );
      const result = await response.json();

      setSelectedAddress({
        name: result.results[0].formatted_address.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
      });
    } catch (error) {
      console.log("error get address from map ", error);
    }
  };
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");

    getProfileInfo(phone)
      .then((response) => {
        if (response.success) {
          setProfileInfo(response.content.client);
          if (response.content.client.adresses) {
            setSelectedAddress(
              response.content.client.adresses?.find(
                (addrs) => addrs.isSelected == true
              )
            );
          } else if (location.latitude !== "" && location.longitude !== "") {
            getAddressFromApi(location.latitude, location.longtitude);

            setSelectedAddress([]);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
    }
    console.log("loca");
    
    const location = await Location.getLastKnownPositionAsync({});
    console.log(location);
    
    setStateLocation(location);
    try {
      store.dispatch({
        type: "locationSlice/setLocation",
        payload: {
          latitude: locationState.coords.latitude,
          longtitude: locationState.coords.longitude,
        },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  }

  const storelist = useSelector(
    (state: Storage) => state.entities.storeSlice.store
  );

  const pencilEditClick = () => {
    if (sellingType == "delivery") {
      setModelHiddenAddress(true);
    } else {
      navigation.navigate("PizzaStore");
    }
  };
  useEffect(() => {
    if (isAuthenticated) {
      doGetProfileInfo();
    }
    if(location?.latitude != ""){
      getAddressFromApi(location?.latitude , location?.longtitude)
    }
  }, []);

  function isObjEmpty(obj) {
    return Object.keys(obj).length === 0;
  }

  
  console.log("selectedAddress", selectedAddress);

  return (
    <View
      testID="toggleWrapper-test-id"
      style={[
        sellingType == "delivery"
          ? { backgroundColor: themeColors.quaternary }
          : { backgroundColor: themeColors.headerPickupModeColor },
        styles.container,
      ]}
    >
      <View
        testID="btn-switch-wrapper-test-id"
        style={{ justifyContent: "center" }}
      >
        <AppSwitch
          onPress={() => {
            setToggleValue((current) => !toggleValue);
            if (!toggleValue) {
              navigation.navigate("PizzaStore");
              setSellingType("pickup");
            } else {
              navigation.navigate("Home");
              setSellingType("delivery");
            }
          }}
          state={toggleValue}
        />
      </View>
      <View style={styles.addressView}>
        <View style={styles.verticaleLine}></View>
        <View style={styles.textView}>
          <AppText fontSize={10} fontWeight={700} style={styles.title}>
            {sellingType == "delivery" ? delivery : pickup}
          </AppText>
          {sellingType == "delivery" ? (
            isAuthenticated && typeof selectedAddress?.name !== "undefined" ? (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                {selectedAddress?.name}
              </AppText>
            ) : location.latitude != "" ? (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
              {selectedAddress?.name}
            </AppText>
            ) : (
              <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AppText
                fontSize={10}
                fontWeight={400}
                style={styles.paragraphe}
              >
                Veillez{" "}
                <AppText
                  fontSize={10}
                  fontWeight={700}
                  style={styles.paragraphe}
                >
                  autoriser la localisation
                </AppText>{" "}
                ou{" "}
                <AppText
                  fontSize={10}
                  fontWeight={700}
                  style={styles.paragraphe}
                >
                  entrez l'addresse
                </AppText>{" "}
                de livraison
              </AppText>
              <Pressable
                style={{
                  width: 60,
                  height: 30,
                  backgroundColor: "pink",
                  justifyContent: "center",
                  borderRadius: 16,
                }}
                onPress={() => getLocation()}
              >
                <AppText
                  fontSize={10}
                  fontWeight={700}
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    textAlign: "center",
                  }}
                >
                  Autoriser
                </AppText>
              </Pressable>
            </View>
            )
          ) : !isObjEmpty(storelist) ? (
            <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
              {storelist?.name} {storelist?.adresses?.name}
            </AppText>
          ) : (
            <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
              Veillez selectionnez un store !
            </AppText>
          )}
        </View>
      </View>
      <View style={styles.editView}>
        <Pressable
          testID="edit-btn-test-id"
          style={styles.pencilView}
          onPress={() => pencilEditClick()}
        >
          <IconPencil name="edit-3" size={22} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
  },
  wrapperView: {
    backgroundColor: "#EEEEEE",
    display: "flex",
    flexDirection: "row",
    width: 84,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
  },
  addressView: {
    height: "80%",
    width: "55%",
    display: "flex",
    flexDirection: "row",
    alignSelf: "center",
  },
  editView: {
    display: "flex",
    flexDirection: "row",
    width: "20%",
    justifyContent: "space-evenly",
  },

  pizzaView: {
    height: 40,
    width: 40,
    justifyContent: "center",
    borderRadius: 50,
    display: "flex",
    alignSelf: "flex-start",
    padding: 3,
  },

  verticaleLine: {
    height: "100%",
    width: 1,
    backgroundColor: "#909090",
  },
  title: {
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 16,
    fontStyle: "normal",
    color: "black",
  },
  paragraphe: {
    fontSize: 10,
    fontWeight: "400",
    width: "78%",
  },
  textView: {
    justifyContent: "center",
    alignSelf: "center",
    marginLeft: 10,
  },
  pencilView: {
    alignSelf: "center",
  },
});
export default HomeHead;
