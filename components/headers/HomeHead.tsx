import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import LocationPin from "react-native-vector-icons/MaterialIcons";

import { AppContextType, AppContext } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";

import { useStore } from "react-redux";
import { Store } from "redux";
import {
  checkLocationServices,
  getAddressFromApi,
  getLocation,
} from "../../utils";

interface props {
  setModelHiddenAddress?: (args: boolean) => void;
  setModalSwitch: (args: boolean) => void;
}

interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}

const HomeHead = ({ setModelHiddenAddress }: props) => {
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);
  const { sellingType, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
  const [selectedAddress, setSelectedAddress] = useState<address>();

  const location = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const storelist = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store
  );
  const stateStatus = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  function isObjEmpty(obj) {
    return Object.keys(obj).length === 0;
  }

  const getAddressFromCoords = (latitude: number, longitude: number) => {
    return getAddressFromApi(latitude, longitude)
      .then((response: any) => {
        setSelectedAddress({
          name: response?.results?.[0]?.formatted_address.substring(1, 45),
          latitude: latitude,
          longtitude: longitude,
          isSelected: true,
        });
        try {
          store.dispatch({
            type: "addressSlice/setAddress",
            payload: {
              selected: {
                name: response?.results?.[0]?.formatted_address.substring(
                  1,
                  45
                ),
                latitude: latitude,
                longtitude: longitude,
                isSelected: true,
              },
            },
          });
        } catch (error) {
          console.log("error redux store", error);
        }
        return response?.results?.[0]?.formatted_address.substring(1, 45);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getProfileInfo(phone, token)
      .then((response) => {
        if (response?.status == 500) {
          setNetworkError(true);
          return;
        }
        if (response?.success) {
          if (response?.content?.client?.adresses) {
            const selected = response?.content?.client?.adresses?.find(
              (addrs: address) => addrs?.isSelected == true
            );
            try {
              store.dispatch({
                type: "addressSlice/setAddress",
                payload: {
                  selected,
                },
              });
            } catch (error) {
              console.log("error redux store ----------", error);
            }
          } else if (location?.latitude !== "" && location?.longitude !== "") {
            getAddressFromApi(location?.latitude, location?.longtitude);
          }
        }
      })
      .catch((error) => {
        console.log("error ----------", error);
      });
  };

  const doGetLocation = () => {
    getLocation().then((res) => {
      if (Boolean(res)) {
        const nameAddress = getAddressFromCoords(
          res?.coords?.latitude,
          res?.coords?.longitude
        );
        try {
          store.dispatch({
            type: "locationSlice/setLocation",
            payload: {
              latitude: res.coords.latitude,
              longtitude: res.coords.longitude,
              name: nameAddress,
            },
          });
        } catch (error) {
          console.log("error redux store ----------", error);
        }
      }
    }).catch((error) => {
      console.log("error" , error);
      
    })
  };

  const localisationPress = () => {
    if (sellingType == "delivery") {
      setModelHiddenAddress(true);
    } else {
      navigation.navigate("PizzaStore");
    }
  };

  useEffect(() => {
    if (Boolean(stateStatus)) {
      doGetProfileInfo();
      doGetLocation();
    }
  }, []);

  return (
    <View>
      {Boolean(stateStatus) ? (
        <View>
          {Boolean(addressStore?.name) ? (
            <View testID="toggleWrapper-test-id" style={[styles.validCase]}>
              <View
                style={{
                  flexDirection: "row",
                  height: 34,
                  width: "90%",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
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
                        alignItems: "flex-end",
                      }}
                      onPress={() => localisationPress()}
                    >
                      <LocationPin
                        name="location-pin"
                        size={22}
                        color={themeColors.btnGreen}
                      />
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
                        alignItems: "flex-end",
                      }}
                      onPress={() => localisationPress()}
                    >
                      <LocationPin
                        name="location-pin"
                        size={22}
                        color={themeColors.btnGreen}
                      />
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
                  : { backgroundColor: themeColors.ingrediantCompositionColor },
                styles.guestCase,
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  width: "90%",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {sellingType == "delivery" ? (
                  <Pressable
                    style={{
                      width: "100%",
                      backgroundColor: "white",
                      height: 34,
                      flexDirection: "row",
                      borderRadius: 50,
                      borderColor: "#FFACAC",
                      borderWidth: 1.5,
                      justifyContent: "center",
                    }}
                    onPress={() => doGetLocation()}
                  >
                    <View
                      style={{
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: 5,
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
                        borderRadius: 50,
                        justifyContent: "center",
                        alignItems: "flex-start",
                      }}
                    >
                      <LocationPin
                        name="location-pin"
                        size={22}
                        color={themeColors.btnGreen}
                      />
                    </View>
                  </Pressable>
                ) : (
                  <View
                    style={{
                      flexDirection: "row",
                      width: "100%",
                      justifyContent: "space-between",
                    }}
                  >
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
                        Veiller selectionez un
                      </AppText>
                    </View>
                    <Pressable
                      style={{ height: "100%" }}
                      onPress={() => localisationPress()}
                    >
                      <LocationPin
                        name="location-pin"
                        size={22}
                        color={themeColors.btnGreen}
                      />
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
              : { backgroundColor: themeColors.ingrediantCompositionColor },
            styles.guestCase,
          ]}
        >
          {sellingType == "delivery" ? (
            <View
              style={{
                flexDirection: "row",
                width: "90%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Pressable
                style={{
                  width: "100%",
                  backgroundColor: "white",
                  height: 34,
                  flexDirection: "row",
                  borderRadius: 50,
                  borderColor: "#FFACAC",
                  borderWidth: 1.5,
                  justifyContent: "center",
                }}
                onPress={() => navigation.navigate("Login")}
              >
                <View
                  style={{
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 5,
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
                    borderRadius: 50,
                    justifyContent: "center",
                    alignItems: "flex-start",
                  }}
                >
                  <LocationPin
                    name="location-pin"
                    size={22}
                    color={themeColors.btnGreen}
                  />
                </View>
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={{
                width: "90%",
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
                    {storelist?.store?.name} {storelist?.store?.adresses?.name}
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
                  alignItems: "flex-end",
                }}
                onPress={() => localisationPress()}
              >
                <LocationPin
                  name="location-pin"
                  size={22}
                  color={themeColors.btnGreen}
                />
              </Pressable>
            </Pressable>
          )}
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
  },
});
export default HomeHead;
