import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Text,
  Modal,
  TouchableOpacity,
  Image,
} from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import LocationPin from "react-native-vector-icons/MaterialIcons";

import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import AppSwitch from "../Buttons/AppSwitchButton";
import { isAuthenticated } from "../../utils";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";
import { Animated, Button } from "react-native";

import * as Location from "expo-location";
import { useStore } from "react-redux";
import { Store } from "redux";
import Icon from "react-native-vector-icons/MaterialIcons";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
  setModalSwitch: (args: boolean) => void;
}

interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}

const HomeHead = ({ setModelHiddenAddress, setModalSwitch }: props) => {
  const navigation: any = React.useContext(NavigationContext);

  const [selectedAddress, setSelectedAddress] = useState<address>();
  const store = useStore() as Store;
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;

  const [isOn, setIsOn] = useState(false);
  const translateX = new Animated.Value(toggleValue ? 15 : -15);

  console.log(toggleValue);
  
  const toggleSwitch = () => {
    if (orderState.length > 0) {
      setModalSwitch(true);
      // setToggleValue((current) => !toggleValue);
    } else {
    setIsOn(!isOn);
    Animated.spring(translateX, {
      toValue: !toggleValue ? -15 : 15,
      useNativeDriver: true,
    }).start();
    if (sellingType == "delivery") {
      setSellingType("pickup");
      setToggleValue(!toggleValue)
      navigation.navigate("PizzaStore");


    } else {
      setSellingType("delivery");
      setToggleValue(!toggleValue)
      navigation.navigate("Home");


    }
  }
  };
  const delivery: string = "Delivery";
  const pickup: string = "Pickup";
  const location = useSelector(
    (state: Storage) => state.entities.locationSlice.user
  );
  const addressStore = useSelector(
    (state: Storage) => state.entities.addressSlice.address
  );

  const getAddressFromApi = async (latitude: number, longitude: number) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`
      );
      const result = await response.json();

      setSelectedAddress({
        name: result.results[0].formatted_address.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
        isSelected: true,
      });
    } catch (error) {
      console.log("error get address from map ", error);
    }
  };
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getProfileInfo(phone, token)
      .then((response) => {
        if (response.success) {
          if (response.content.client.adresses) {
            const selected = response.content.client.adresses?.find(
              (addrs: address) => addrs.isSelected == true
            );
            setSelectedAddress(selected);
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
          } else if (location.latitude !== "" && location.longitude !== "") {
            getAddressFromApi(location.latitude, location.longtitude);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const doGetLocation = () => {
    getLocation().then((res) => {
      if (res != null) {
        try {
          store.dispatch({
            type: "locationSlice/setLocation",
            payload: {
              latitude: res.coords.latitude,
              longtitude: res.coords.longitude,
            },
          });
        } catch (error) {
          console.log("error redux store", error);
        }
      }
    });
  };

  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return;
    }

    const location = await Location.getLastKnownPositionAsync({});

    return location;
  }

  const storelist = useSelector(
    (state: Storage) => state.entities.storeSlice.store
  );

  const orderState = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );

  const pencilEditClick = () => {
    if (sellingType == "delivery") {
      setModelHiddenAddress(true);
    } else {
      navigation.navigate("PizzaStore");
    }
  };
  useEffect(() => {
    isAuthenticated().then((res) => {
      if (res) {
        doGetProfileInfo();
      }
    });

    if (location?.latitude != "") {
      getAddressFromApi(location?.latitude, location?.longtitude);
    }
  }, []);

  function isObjEmpty(obj) {
    return Object.keys(obj).length === 0;
  }

  const togglePickupDelivery = () => {
    if (orderState.length > 0) {
      setModalSwitch(true);
      // setToggleValue((current) => !toggleValue);
    } else {
      setToggleValue((current) => !toggleValue);
   
      if (!toggleValue) {
        navigation.navigate("PizzaStore");
        setSellingType("pickup");
      } else {
        navigation.navigate("Home");
        setSellingType("delivery");
      }
      setIsOn(!isOn);
      Animated.spring(translateX, {
        toValue: isOn ? -25 : 25,
        useNativeDriver: true,
      }).start();
    }
  };
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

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
        style={{ justifyContent: "center", height: "100%", width: "25%" }}
      >
        <TouchableOpacity
          style={{
            height: 35,
            width: "70%",
            justifyContent: "space-evenly",
            alignItems: "center",
            alignSelf: "center",
            flexDirection: "row",
            backgroundColor: "white",
            borderRadius: 18,
          }}
          onPress={toggleSwitch}
        >
          <Animated.View
            style={[
              sellingType == "delivery"
                ? {
                    backgroundColor: "#159B7B",
                  }
                : {
                    backgroundColor: "red",
                  },
              styles.circle,
              {
                transform: [{ translateX }],
                justifyContent: "center",
                alignItems: "center",
                position :"absolute",
                marginLeft : 15
              },
            ]}
          />
              {sellingType ==  "delivery" ? (
                <Image
                  style={{
                    height: "40%",
                    width: "40%",
                    resizeMode: "contain",
                    alignItems: "center",
                  }}
                  source={require("./../../assets/DeliveryIcon.png")}
                />

              ) : (
                <Image
                style={{
                  height: "40%",
                  width: "40%",
                  resizeMode: "contain",
                  alignItems: "center",
                }}
                source={require("./../../assets/deliveryModeIcon.png")}
              />
              )}
                            {sellingType ==  "delivery" ? (

              <Image
                style={{
                  height: "70%",
                  width: "70%",
                  resizeMode: "contain",
                  alignItems: "center",
                }}
                source={require("./../../assets/PickupIcon.png")}
              />)
              : 
              (
                <Image
                style={{
                  height: "70%",
                  width: "70%",
                  resizeMode: "contain",
                  alignItems: "center",
                }}
                source={require("./../../assets/store-pickup-icon.png")}
              />
              )}
        </TouchableOpacity>
      </View>
      <View style={styles.addressView}>
        <View style={styles.textView}>
          <AppText fontSize={10} fontWeight={700} style={styles.title}>
            {sellingType == "delivery" ? delivery : pickup}
          </AppText>
          {sellingType == "delivery" ? (
            stateStatus !== "" && addressStore?.name !== "" ? (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                {addressStore?.name}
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
                  fontWeight={700}
                  style={[
                    stateStatus != "" ? { width: "70%" } : { width: "100%" },
                    styles.paragraphe,
                  ]}
                >
                  autoriser la localisation ?
                </AppText>
                {stateStatus != "" ? (
                  <Pressable
                    style={{
                      width: "30%",
                      height: "80%",
                      backgroundColor: "pink",
                      justifyContent: "center",
                      borderRadius: 16,
                      paddingHorizontal: 2,
                      alignSelf: "center",
                    }}
                    onPress={() => doGetLocation()}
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
                      OK
                    </AppText>
                  </Pressable>
                ) : (
                  <></>
                )}
              </View>
            )
          ) : !isObjEmpty(storelist) ? (
            <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
              {storelist?.store?.name} {storelist?.store?.adresses?.name}
            </AppText>
          ) : (
            <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
              Veillez selectionnez un store !
            </AppText>
          )}
        </View>
      </View>
      {Boolean(stateStatus) ? (
        <View style={styles.editView}>
          <Pressable
            testID="edit-btn-test-id"
            style={styles.pencilView}
            onPress={() => pencilEditClick()}
          >
            <LocationPin name="location-pin" size={22} />
          </Pressable>
        </View>
      ) : !Boolean(location?.latitude) && sellingType == "delivery" ? (
        <View
          style={{
            display: "flex",
            width: "20%",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <Pressable
            style={{
              width: "80%",
              height: "50%",
              backgroundColor: "pink",
              justifyContent: "center",
              borderRadius: 16,
              paddingHorizontal: 2,
              alignSelf: "center",
            }}
            onPress={() => doGetLocation()}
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
              OK
            </AppText>
            
          </Pressable>
        </View>
      ) : (
        <View
          style={{
            display: "flex",
            width: "20%",
            justifyContent: "center",
            height: "100%",
          }}
        ></View>
      )}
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
  circle: {
    width: 35,
    height: 35,
    borderRadius: 18,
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
    justifyContent: "center",
    height: "100%",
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
