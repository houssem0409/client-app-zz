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
import IconDelivery from "react-native-vector-icons/MaterialIcons";
import IconPickup from "react-native-vector-icons/MaterialCommunityIcons";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import IconLocation from "react-native-vector-icons/Entypo";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";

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
        setToggleValue(!toggleValue);
        navigation.navigate("PizzaStore");
      } else {
        setSellingType("delivery");
        setToggleValue(!toggleValue);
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

  console.log(selectedAddress);

  const doGetLocation = () => {
    getLocation().then((res) => {
      if (Boolean(res)) {
        getAddressFromApi(res.coords.latitude, res.coords.longitude);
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

  const localisationPress = () => {
    if (sellingType == "delivery") {
      setModelHiddenAddress(true);
    } else {
      navigation.navigate("PizzaStore");
    }
  };
  useEffect(() => {
    isAuthenticated().then((res) => {
      console.log("res", res);

      if (res) {
        doGetProfileInfo();
      }
    });

    if (Boolean(location?.latitude)) {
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

  console.log(selectedAddress?.name, addressStore?.name);

  return (
    <View>
      {Boolean(stateStatus) ? (
        <View>
          {Boolean(addressStore?.name) || Boolean(selectedAddress?.name) ? (
            <View
              testID="toggleWrapper-test-id"
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.quaternary }
                  : { backgroundColor: themeColors.headerPickupModeColor },
                styles.validCase,
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "flex-start",
                }}
              >
                <Pressable
                  style={{
                    height: 35,
                    alignSelf: "center",
                    backgroundColor: "white",
                    borderRadius: 18,
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "flex-start",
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
                        position: "absolute",
                        marginLeft: "2.5%",
                      },
                    ]}
                  />
                  {sellingType == "delivery" ? (
                    <IconDelivery
                      name="delivery-dining"
                      size={24}
                      color="white"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                        marginHorizontal: 5,
                      }}
                    />
                  ) : (
                    <IconDelivery
                      name="delivery-dining"
                      size={24}
                      color="black"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                        marginHorizontal: 5,
                      }}
                    />
                  )}
                  {sellingType == "delivery" ? (
                    <IconPickup
                      name="store"
                      size={24}
                      color="black"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                        marginHorizontal: 5,
                      }}
                    />
                  ) : (
                    <IconPickup
                      name="store"
                      size={24}
                      color="white"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                        marginHorizontal: 5,
                      }}
                    />
                  )}
                </Pressable>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  height: 34,
                  width: "75%",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                }}
              >
                {sellingType == "delivery" ? (
                  <Pressable
                    style={{
                      width: "100%",
                      flexDirection: "row",
                      borderRadius: 50,
                    }}
                  >
                    {Boolean(addressStore?.name) ? (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Delivery
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          {addressStore?.name}
                        </AppText>
                      </View>
                    ) : (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Delivery
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          {selectedAddress?.name}
                        </AppText>
                      </View>
                    )}
                    <Pressable
                      style={{
                        flex: 1,
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                      onPress={() => localisationPress()}
                    >
                      <LocationPin name="location-pin" size={22} />
                    </Pressable>
                  </Pressable>
                ) : (
                  <Pressable
                    style={{
                      width: "100%",
                      flexDirection: "row",
                      borderRadius: 50,
                    }}
                  >
                    {!isObjEmpty(storelist) ? (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Pickup
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          {storelist?.store?.name}{" "}
                          {storelist?.store?.adresses?.name}
                        </AppText>
                      </View>
                    ) : (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Pickup
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          Veiller selectionez un store
                        </AppText>
                      </View>
                    )}
                    <Pressable
                      style={{
                        flex: 1,
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                      onPress={() => localisationPress()}
                    >
                      <LocationPin name="location-pin" size={22} />
                    </Pressable>
                  </Pressable>
                )}
              </View>
            </View>
          ) : (
            <View
              testID="toggleWrapper-test-id"
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.quaternary }
                  : { backgroundColor: themeColors.headerPickupModeColor },
                styles.guestCase,
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  width: "25%",
                }}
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
                        position: "absolute",
                        marginLeft: 10,
                      },
                    ]}
                  />
                  {sellingType == "delivery" ? (
                    <IconDelivery
                      name="delivery-dining"
                      size={24}
                      color="white"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  ) : (
                    <IconDelivery
                      name="delivery-dining"
                      size={24}
                      color="black"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  )}
                  {sellingType == "delivery" ? (
                    <IconPickup
                      name="store"
                      size={24}
                      color="black"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  ) : (
                    <IconPickup
                      name="store"
                      size={24}
                      color="white"
                      style={{
                        alignSelf: "center",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  )}
                </TouchableOpacity>
              </View>
              <View
                style={{
                  flexDirection: "row",

                  width: "60%",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                }}
              >
                {sellingType == "delivery" ? (
                  <Pressable
                    style={{
                      width: "100%",
                      backgroundColor: "#FFACAC",
                      height: 34,
                      flexDirection: "row",
                      borderRadius: 50,
                    }}
                    onPress={() => doGetLocation()}
                  >
                    <View
                      style={{
                        flex: 4,
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <AppText
                        fontSize={14}
                        fontWeight={400}
                        style={{ textAlign: "center" }}
                      >
                        Autoriser la localisation
                      </AppText>
                    </View>
                    <View
                      style={{
                        flex: 1,
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <LocationPin name="location-pin" size={22} />
                    </View>
                  </Pressable>
                ) : (
                  <View
                    style={{
                      width: "100%",
                      flexDirection: "row",
                    }}
                  >
                    {!isObjEmpty(storelist) ? (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Pickup
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          {storelist?.store?.name}{" "}
                          {storelist?.store?.adresses?.name}
                        </AppText>
                      </View>
                    ) : (
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Pickup
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          Veiller selectionez un store
                        </AppText>
                      </View>
                    )}
                    <Pressable
                      style={{
                        justifyContent: "center",
                      }}
                      onPress={() => localisationPress()}
                    >
                      <IconLocation name="location-pin" size={24} />
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          )}
        </View>
      ) : (
        <View
          testID="toggleWrapper-test-id"
          style={[
            sellingType == "delivery"
              ? { backgroundColor: themeColors.quaternary }
              : { backgroundColor: themeColors.headerPickupModeColor },
            styles.guestCase,
          ]}
        >
          <View
            style={{
              flexDirection: "row",
              width: "25%",
            }}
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
                    position: "absolute",
                    marginLeft: 10,
                  },
                ]}
              />
              {sellingType == "delivery" ? (
                <IconDelivery
                  name="delivery-dining"
                  size={24}
                  color="white"
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              ) : (
                <IconDelivery
                  name="delivery-dining"
                  size={24}
                  color="black"
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              )}
              {sellingType == "delivery" ? (
                <IconPickup
                  name="store"
                  size={24}
                  color="black"
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              ) : (
                <IconPickup
                  name="store"
                  size={24}
                  color="white"
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                />
              )}
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",

              width: "60%",
              alignItems: "flex-end",
              justifyContent: "flex-end",
            }}
          >
            {sellingType == "delivery" ? (
              <Pressable
                style={{
                  width: "100%",
                  backgroundColor: "#FFACAC",
                  height: 34,
                  flexDirection: "row",
                  borderRadius: 50,
                }}
                onPress={() => navigation.navigate("Login")}
              >
                <View
                  style={{
                    flex: 4,
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <AppText
                    fontSize={14}
                    fontWeight={400}
                    style={{ textAlign: "center" }}
                  >
                    Autoriser la localisation
                  </AppText>
                </View>
                <View
                  style={{
                    flex: 1,
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <LocationPin name="location-pin" size={22} />
                </View>
              </Pressable>
            ) : (
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                }}
              >
                {!isObjEmpty(storelist) ? (
                  <View
                    style={{
                      flex: 4,
                      borderRadius: 50,
                    }}
                  >
                    <AppText
                      fontSize={14}
                      fontWeight={600}
                      style={{ textAlign: "left" }}
                    >
                      Pickup
                    </AppText>
                    <AppText
                      fontSize={12}
                      fontWeight={400}
                      style={{ textAlign: "left", lineHeight: 18 }}
                      numberOfLines={1}
                    >
                      {storelist?.store?.name}{" "}
                      {storelist?.store?.adresses?.name}
                    </AppText>
                  </View>
                ) : (
                  <View
                    style={{
                      flex: 4,
                      borderRadius: 50,
                    }}
                  >
                    <AppText
                      fontSize={14}
                      fontWeight={600}
                      style={{ textAlign: "left" }}
                    >
                      Pickup
                    </AppText>
                    <AppText
                      fontSize={12}
                      fontWeight={400}
                      style={{ textAlign: "left", lineHeight: 18 }}
                      numberOfLines={1}
                    >
                      Veiller selectionez un store
                    </AppText>
                  </View>
                )}
                <Pressable
                  style={{
                    justifyContent: "center",
                  }}
                  onPress={() => localisationPress()}
                >
                  <IconLocation name="location-pin" size={24} />
                </Pressable>
              </View>
            )}
          </View>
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
  guestCase: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 0,
  },
  validCase: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 0,
  },
});
export default HomeHead;
