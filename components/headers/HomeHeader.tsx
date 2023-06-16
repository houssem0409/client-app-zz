import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Animated } from "react-native";

import IconWallet from "react-native-vector-icons/Entypo";

import IconPhone from "react-native-vector-icons/FontAwesome";
import { themeColors } from "../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import saveToSecureStorage from "../../utils/secure-storage/saveToSecureStorage";
import IconDelivery from "react-native-vector-icons/MaterialIcons";
import IconPickup from "react-native-vector-icons/MaterialCommunityIcons";
import getWalletSolde from "../../services/wallet-steps/get-wallet-solde";
import { getSolde } from "../../services/User.service";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import AnimatedLottieView from "lottie-react-native";
interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}
interface props {
  showTotal: boolean;
  setModelHiddenAddress: (args: boolean) => void;
  setModalSwitch: (args: boolean) => void;
}
const HomeHeader = ({ setModalSwitch }: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const { setNetworkError } = React.useContext(TodoContext) as TodoContextType;
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const [loadingMoney, setLoadingMoney] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const translateX = new Animated.Value(toggleValue ? 15 : -15);
  const orderState = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );
  const toggleSwitch = () => {
    if (orderState.length > 0) {
      setModalSwitch(true);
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

  const store = useStore() as Store;

  const getStatusAccount = async () => {
    const data: string | null = await getFromSecureStorage("accountStatus");

    return data;
  };

  function convertToShortNumber(num: number): string {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000).toFixed(1) + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000).toFixed(1) + "b";
    } else {
      return num.toString();
    }
  }
  const getMyPhone = async (): Promise<string | null> => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };
  React.useEffect(() => {
    socket.on("ClientUpdate", (data) => {
      if (data) {
        getMyPhone().then((res) => {
          if (res != null) {
            if (data?.phoneNumber == res) {
              saveToSecureStorage("accountStatus", data?.Status);
            }
          }
        });
      }
    });
    getStatusAccount().then((res: string | null) => {
      if (res?.toUpperCase() == "VALID") {
      } else if (res?.toUpperCase() == "BLOCKED") {
      } else {
      }
    });
  }, []);

  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);

  const gettWalletSolde = async () => {
    setLoadingMoney(true);
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
        if (response.status == 500) {
          setLoadingMoney(false);
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setLoadingMoney(false);
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr --------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  useEffect(() => {
    gettWalletSolde();
  }, []);
  return (
    <View
      style={[
        // sellingType == "delivery"
        //   ? { backgroundColor: themeColors.quaternary }
        //   : { backgroundColor: "#FFF0D2" },
        {
          width: "100%",
          height: "100%",
          alignSelf: "center",
          justifyContent: "center",
        },
      ]}
    >
      <View style={styles.container}>
        <View
          style={{
            width: "25%",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            paddingLeft: 15,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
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
          </View>
        </View>
        <View style={{ width: "35%" }}>
          {stateStatus.toUpperCase() == "BLOCKED" && (
            <View
              style={{
                height: 40,
                justifyContent: "center",
              }}
            >
              <AppText
                fontSize={12}
                fontWeight={600}
                color="#CC4242"
                style={{ lineHeight: 18, textAlign: "left" }}
              >
                Compte est bloquée
              </AppText>
            </View>
          )}
        </View>
        <View
          style={{
            width: "40%",
            justifyContent: "center",
          }}
        >
          {stateStatus.toUpperCase() == "VALID" ? (
            <View
              style={{
                width: "100%",
                height: "100%",
                justifyContent: "center",
                alignSelf: "flex-end",
              }}
            >
              {loadingMoney ? (
                <View style={styles.card}>
                  <AnimatedLottieView
                    source={require("./../../assets/lottie-animations/WalletMoneyLoad.json")}
                    autoPlay
                    loop
                    style={{
                      alignSelf: "center",
                      justifyContent: "center",
                      height: "100%",
                      width: "70%",
                    }}
                  />
                </View>
              ) : (
                <Pressable
                  testID="btn-wallet-test-id"
                  style={styles.card}
                  onPress={() => navigation.navigate("RootWallet")}
                >
                  <View
                    style={{
                      alignItems: "flex-end",
                      justifyContent: "flex-start",
                      flexDirection: "row",
                    }}
                  >
                    <AppText
                      fontSize={16}
                      fontWeight={400}
                      style={styles.WalletTotalText}
                    >
                      {sold == 0 ? (
                        <AppText fontSize={16} fontWeight={600}>
                          0,
                          <AppText fontSize={12} fontWeight={500}>
                            000
                          </AppText>
                        </AppText>
                      ) : (
                        <AppText fontSize={16} fontWeight={600}>
                          {convertToShortNumber(sold).split(".")[0]}
                          <AppText fontSize={12} fontWeight={500}>
                            ,
                            {convertToShortNumber(sold)
                              .split(".")[1]
                              .substring(0, 3)}{" "}
                          </AppText>
                        </AppText>
                      )}
                    </AppText>
                    <AppText
                      fontSize={8}
                      style={{
                        justifyContent: "flex-start",
                        alignSelf: "flex-start",
                      }}
                    >
                      DT
                    </AppText>
                  </View>
                  <View
                    style={{
                      marginLeft: 3,
                      height: "100%",
                      alignItems: "flex-end",
                      justifyContent: "center",
                    }}
                  >
                    <IconWallet name="wallet" size={24} />
                  </View>
                </Pressable>
              )}
            </View>
          ) : stateStatus.toUpperCase() == "BLOCKED" ? (
            <View
              style={{
                width: "100%",
                height: "100%",
                justifyContent: "center",
              }}
            >
              <Pressable
                testID="btn-wallet-test-id"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  height: 44,
                  width: "100%",
                  alignSelf: "center",
                }}
              >
                <View
                  style={{
                    alignItems: "center",
                    justifyContent: "space-around",
                    flexDirection: "row",
                    backgroundColor: "white",
                    height: "70%",
                    borderRadius: 10,
                    padding: 5,
                  }}
                >
                  <AppText
                    fontSize={14}
                    fontWeight={600}
                    style={styles.contactus}
                  >
                    Contactez-nous
                  </AppText>
                  <IconPhone
                    name="phone"
                    size={18}
                    color="#159B7B"
                    style={{ borderRadius: 10 }}
                  />
                </View>
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={styles.connect}
              onPress={() => navigation.navigate("Login")}
            >
              <AppText
                color={themeColors.TextColor}
                fontSize={12}
                fontWeight={600}
              >
                Se connecter
              </AppText>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    // justifyContent: "space-evenly",
    alignItems: "center",
    height: "100%",
    width: "100%",
    alignSelf: "center",
  },
  total: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 33,
    width: "30%",
    borderRadius: 8,
  },
  card: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: 36,
    alignSelf: "flex-end",
    backgroundColor: "white",
    justifyContent: "center",
    borderRadius: 80,
    marginRight: 15,
    paddingHorizontal: 12,
  },
  connect: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 33,
    width: "90%",
    backgroundColor: "white",
    borderRadius: 50,
  },
  totalText: {
    fontSize: 14,
    lineHeight: 16,
    marginLeft: 3,
  },
  WalletTotalText: {
    lineHeight: 24,
    alignSelf: "center",
  },
  contactus: {
    lineHeight: 21,
    alignSelf: "center",
  },
  circle: {
    width: 35,
    height: 35,
    borderRadius: 18,
  },
});
export default HomeHeader;
