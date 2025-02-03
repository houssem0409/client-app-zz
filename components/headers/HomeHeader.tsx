import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Animated, Linking } from "react-native";

import IconWallet from "react-native-vector-icons/Entypo";

import IconPhone from "react-native-vector-icons/FontAwesome";
import { themeColors } from "../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import saveToSecureStorage from "../../utils/secure-storage/saveToSecureStorage";
import IconDelivery from "react-native-vector-icons/MaterialIcons";
import IconPickup from "react-native-vector-icons/MaterialCommunityIcons";
import { getSolde } from "../../services/User.service";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import AnimatedLottieView from "lottie-react-native";
import { convertToShortNumber } from "../../utils";
import envconf from "../../envConf";

interface props {
  showTotal: boolean;
  setModelHiddenAddress?: (args: boolean) => void;
  setModalSwitch: (args: boolean) => void;
}
const HomeHeader = ({ setModalSwitch }: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const { setNetworkError } = React.useContext(AppContext) as AppContextType;
  const { sellingType, toggleSwitch, translateX } = React.useContext(
    AppContext
  ) as AppContextType;
  const [loadingMoney, setLoadingMoney] = useState(false);
  const orderState = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );

  const store = useStore() as Store;

  const getStatusAccount = async () => {
    const data: string | null = await getFromSecureStorage("accountStatus");

    return data;
  };

  const getMyPhone = async (): Promise<string | null> => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };

  const socketEv = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");

    socket.on("ClientUpdate", (data) => {
      console.log("data =========>", data);

      if (data?.phoneNumber == phoneNumber) {
        getMyPhone()
          .then((res) => {
            if (res != null) {
              if (data?.phoneNumber == res) {
                saveToSecureStorage("accountStatus", data?.Status);
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      }
    });
  };

  React.useEffect(() => {
    socketEv();

    getStatusAccount().then((res: string | null) => {
      if (res?.toUpperCase() == "VALID") {
      } else if (res?.toUpperCase() == "BLOCKED") {
      } else {
      }
    });
  }, []);

  const stateStatus = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  let sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );

  const gettWalletSolde = async (): Promise<void> => {
    setLoadingMoney(true);
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token, setNetworkError)
      .then((response) => {
        setLoadingMoney(false);
        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setLoadingMoney(false);
          let sold = response?.content?.sold;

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
        console.log("error ------------", error);
      });
  };
  const storeSelected = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store?.publicKey
  );

  useEffect(() => {
    gettWalletSolde();
  }, []);

  const activeStores: any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.allStores]; // Creates a new array
  });


  const anyActiveStore = () => {
    // Check if there's any store with 'active' set to true
    return activeStores.some((store) => store.store?.active === true);
  };
  const doCall = () => {
    Linking.openURL(`tel:${envconf?.EXPO_PUBLIC_PIZZAIE_CONTACT}`);
  };
  return (
    <>
      {!anyActiveStore() && stateStatus.toUpperCase() != "BLOCKED" ? (
        <View style={styles.content}>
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
                  onPress={() =>
                    toggleSwitch(
                      orderState,
                      navigation,
                      setModalSwitch,
                      storeSelected
                    )
                  }
                >
                  <Animated.View
                    style={[
                      sellingType == "delivery"
                        ? {
                            backgroundColor: themeColors.btnGreen,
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
          <View style={styles.contentWrapper}>
            <AppText
              color={"#000"}
              fontSize={12}
              fontWeight={600}
              style={{ textAlign: "left" }}
            >
              Aucun magazin n'est disponible
            </AppText>
          </View>

          <View style={styles.wrapper}>
            {stateStatus.toUpperCase() == "VALID" ? (
              <View style={styles.moneyWrapper}>
                {loadingMoney ? (
                  <View style={styles.card}>
                    {/* valider */}
                    <AnimatedLottieView
                      source={require("./../../assets/lottie-animations/WalletMoneyLoad.json")}
                      autoPlay
                      loop
                      style={styles.animationWalletLoad}
                    />
                  </View>
                ) : (
                  <Pressable
                    testID="btn-wallet-test-id"
                    style={styles.card}
                    onPress={() => navigation.navigate("RootWallet")}
                  >
                    <View style={styles.wrapperWallet}>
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
                            {typeof sold == "number"
                              ? convertToShortNumber(sold)
                              : sold}
                          </AppText>
                        )}
                      </AppText>
                    </View>
                    <View style={styles.walletIconWrapper}>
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
                  <Pressable
                    style={{
                      alignItems: "center",
                      justifyContent: "space-around",
                      flexDirection: "row",
                      backgroundColor: "white",
                      height: "70%",
                      borderRadius: 10,
                      padding: 5,
                    }}
                    onPress={() => doCall()}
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
                      color={themeColors.btnGreen}
                      style={{ borderRadius: 10 }}
                    />
                  </Pressable>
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
      ) : (
        <View
          style={[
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
                    onPress={() =>
                      toggleSwitch(
                        orderState,
                        navigation,
                        setModalSwitch,
                        storeSelected
                      )
                    }
                  >
                    <Animated.View
                      style={[
                        sellingType == "delivery"
                          ? {
                              backgroundColor: themeColors.btnGreen,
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
                  {/* <ToggleMode
                    orderState={orderState}
                    setModalSwitch={setModalSwitch}
                    storeSelected={storeSelected}
                  /> */}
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
                    color={themeColors.primaryRedColor}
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
                              {typeof sold == "number"
                                ? convertToShortNumber(sold)
                                : convertToShortNumber(sold)?.split(".")?.[0]}
                            </AppText>
                          )}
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
                    <Pressable
                      style={{
                        alignItems: "center",
                        justifyContent: "space-around",
                        flexDirection: "row",
                        backgroundColor: "white",
                        height: "70%",
                        borderRadius: 10,
                        padding: 5,
                      }}
                      onPress={() => doCall()}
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
                        color={themeColors.btnGreen}
                        style={{ borderRadius: 10 }}
                      />
                    </Pressable>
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
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    width: "100%",
    alignSelf: "center",
  },
  content: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  contentWrapper: {
    width: "40%",
    borderRadius: 40,
    padding: 6.5,
  },
  moneyWrapper: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
  wrapperWallet: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    flexDirection: "row",
  },
  walletIconWrapper: {
    marginLeft: 3,
    height: "100%",
    alignItems: "flex-end",
    justifyContent: "center",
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
  animationWalletLoad: {
    alignSelf: "center",
    justifyContent: "center",
    height: "100%",
    width: "70%",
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
  dtStyle: {
    justifyContent: "flex-start",
    alignSelf: "flex-start",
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
  wrapper: {
    width: "35%",
    justifyContent: "center",
  },
});
export default HomeHeader;
