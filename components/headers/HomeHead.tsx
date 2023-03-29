import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text, Modal } from "react-native";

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
import Address from "../../utils/interfaces/Address";
import SaveAsFavoriteCard from "../modals/SaveAsFavoriteCard";
import ModalSwitch from "../modals/ModalSwitch";
import { is } from "immer/dist/internal";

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
  const [locationState, setStateLocation] = useState(null);
  const store = useStore() as Store;
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const delivery: string = "Delivery";
  const pickup: string = "Pickup";
  const location = useSelector(
    (state: any) => state.entities.locationSlice.user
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
          console.log("====================================");
          console.log("response", response);
          console.log("====================================");
          if (response.content.client.adresses) {
            console.log("====================================");
            console.log("response", response);
            console.log("====================================");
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

  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
    }

    const location = await Location.getLastKnownPositionAsync({});

    setStateLocation(location);
    try {
      store.dispatch({
        type: "locationSlice/setLocation",
        payload: {
          latitude: location.coords.latitude,
          longtitude: location.coords.longitude,
        },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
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
    }
  };
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  console.log("====================================");
  console.log("fff", selectedAddress, location, addressStore);
  console.log("====================================");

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
        <AppSwitch onPress={() => togglePickupDelivery()} state={toggleValue} />
      </View>
      <View style={styles.addressView}>
        <View style={styles.verticaleLine}></View>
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
      {stateStatus != "" ? (
        <View style={styles.editView}>
          <Pressable
            testID="edit-btn-test-id"
            style={styles.pencilView}
            onPress={() => pencilEditClick()}
          >
            <IconPencil name="edit-3" size={22} />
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
              OK
            </AppText>
          </Pressable>
        </View>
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
