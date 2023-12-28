import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Modal,
  Pressable,
  Alert,
  Linking,
} from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import ModePayementCard from "../components/card/ModePayementCard";
import PanierContentCard from "../components/card/PanierContentCard";
import { addOrder } from "../services/Order.service";
import { useIsFocused } from "@react-navigation/native";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getProfileInfo, getSolde } from "../services/User.service";
import {
  checkIfActive,
  distance,
  quantityInBasket,
  totalPrice,
  totalPriceInBasket,
  totalPricePickup,
} from "../utils";
import * as Location from "expo-location";
import Geolocation from "react-native-geolocation-service";

import { useSelector, useStore } from "react-redux";
import Geocoder from "react-native-geocoding";
import { Store } from "redux";
import ModalSwitch from "../components/modals/ModalSwitch";
import { getAllStores } from "../services/Store.service";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import LottieView from "lottie-react-native";
import Icon from "react-native-vector-icons/AntDesign";

import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import PanierHeader from "../components/headers/PanierHeader";
import ModalPayementPermission from "../components/modals/ModalPayementPermission";
import ValidateAddress from "../components/card/ValidateAddress";
import ModalHorsZone from "../components/modals/ModalHorsZone";
import ModePayementCardPickup from "../components/card/ModePayementCardPickup";
import { LinearGradient } from "expo-linear-gradient";
import ModalViderBasket from "../components/modals/ModalViderBasket";
import AnimatedLottieView from "lottie-react-native";
interface CStore {
  publicKey: string;
  store: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}

export const PanierScreen = ({ navigation }: any): React.ReactElement => {
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modePayement, setModePayement] = useState<boolean>(false);
  const [successTransfer, setSuccessTransfer] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [distanceToStore, setDistanceToStore] = useState(0);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [emptyBasketModal, setEmptyBasketModal] = useState(false);
  const [payementSuccess, setPayementSuccess] = useState<boolean>(false);
  const [selectedAddress, setSelectedAddress] = useState<any>();
  const store = useStore() as Store;

  const [validPayement, setValidPayement] = useState(false);
  const { sellingType, setNetworkError, setScreenRedirection } =
    React.useContext(AppContext) as AppContextType;
  const [loading, setLoading] = useState(false);
  const [modalSwitch, setModalSwitch] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errorState, setErrorState] = useState<boolean>(false);
  const [shortestLoaction, setShortestLoaction] = useState<CStore>();
  const stateProducts = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const [loadingPayement, setLoadingPayement] = useState(false);
  const [errorZone, setErrorZone] = useState<boolean>(false);
  const currentStore = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store
  );

  Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");

  const status = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  const isFocused = useIsFocused();

  const getAddressFromCoords = (latitude: number, longitude: number) => {
    getAddressFromApi(latitude, longitude).then((response: any) => {
      setSelectedAddress({
        name: response?.results?.[0]?.formatted_address.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
        isSelected: true,
      });
    });
  };
  const doGetLocation = () => {
    getLocation().then((res) => {
      if (Boolean(res)) {
        getAddressFromCoords(res?.coords?.latitude, res?.coords?.longitude);
        try {
          store.dispatch({
            type: "locationSlice/setLocation",
            payload: {
              latitude: res?.coords?.latitude,
              longtitude: res?.coords?.longitude,
            },
          });
        } catch (error) {
          console.log("error redux store", error);
        }
      }
    });
  };
  const checkLocationServices = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        console.log("Location services are enabled");
      },
      (error) => {
        if (error.code === 1) {
          Alert.alert(
            "Location Services Disabled",
            "Please enable location services for an optimal experience.",
            [
              {
                text: "OK",
                onPress: () => {
                  Linking.openSettings();
                },
              },
            ]
          );
        } else {
          console.log("Error checking location services:", error);
        }
      }
    );
  };
  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
      checkLocationServices();
      return;
    }

    const location = await Location.getLastKnownPositionAsync({});

    return location;
  }
  const doGetProfileInfo = async (): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    getProfileInfo(phone, token)
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setScreenRedirection("RootPanierCycle");
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setLoading(false);

          setProfileInfo(response.content.client);

          if (response.content.client.adresses.length > 0) {
            const selected = response.content.client.adresses?.find(
              (adr: any) => adr?.isSelected == true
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
          }
          return;
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };
  const getAddressFromApi = async (
    latitude: number,
    longitude: number
  ): Promise<void> => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4`
      );
      const result = await response.json();

      return result;
    } catch (error) {
      console.log("error get address from map ", error);
    }
  };
  const statusUser = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  const gettWalletSolde = async (): Promise<void> => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("RootPanierCycle");

          setNetworkError(true);
          return;
        }
        if (response.success) {
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const stateLocation = useSelector(
    (state: Storage) => state?.entities?.locationSlice
  );

  let currentAddressLatitude = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address?.latitude
  );
  let currentAddressLongtitude = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address?.longtitude
  );
  const addressStor = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );

  const sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );

  function getTheNearestStore(): void {
    let shortestDistance = Infinity;
    let closestLocation = null;
    getAllStores().then((response) => {
      if (!response?.success && response.status == 500) {
        setScreenRedirection("RootPanierCycle");

        setNetworkError(true);
        return;
      }
      if (!response?.success) {
        setErrorState(true);
        setErrorMessage("error while canceling order");
        return;
      }
      if (response.success) {
        response.content.forEach((location: any) => {
          if (Boolean(addressStor?.name)) {
            const d = distance(
              addressStor?.latitude,
              addressStor?.longtitude,
              location.store?.adresses.latitude,
              location.store?.adresses.longtitude
            );
            if (d < shortestDistance) {
              shortestDistance = d;
              closestLocation = location;
            }
          } else if (stateLocation?.user?.latitude != "") {
            const d = distance(
              stateLocation.user.latitude,
              stateLocation.user.longtitude,
              location.store.adresses.latitude,
              location.store.adresses.longtitude
            );
            if (d < shortestDistance) {
              shortestDistance = d;
              closestLocation = location;
            }
          } else {
            return;
          }
        });

        setDistanceToStore(shortestDistance);
        setShortestLoaction(closestLocation);
      }
    });
  }

  useEffect(() => {
    if (isFocused) {
      if (Boolean(statusUser)) {
        doGetLocation();
        gettWalletSolde();
        getTheNearestStore();
      }

      return () => {
        setTimeout(() => {
          setPayementSuccess(false);
        }, 2000);
      };
    }
  }, [currentAddressLongtitude, currentAddressLatitude, isFocused]);

  const viderPanierAction = () => {
    setEmptyBasketModal(true);
  };

  const payer = () => {
    if (!Boolean(statusUser)) {
      navigation.navigate("Login");
    } else {
      if (sellingType == "delivery") {
        if (!modePayement) {
          if (totalPricePickup(stateProducts) > sold) {
            setModePayement(true);
            return;
          } else {
            setValidPayement(true);
          }
        } else {
          addOrderWithOutWallet();
        }
      } else {
        if (!modePayement) {
          if (totalPricePickup(stateProducts) > sold) {
            return;
          } else {
            setValidPayement(true);
          }
        } else {
          setModePayement(false);
        }
      }
    }
  };

  const addOrderWithOutWallet = async () => {
    if (distanceToStore > 15) {
      setErrorZone(true);
      return;
    }

    setLoadingPayement(true);

    const token = await getFromSecureStorage("token");
    const phone = await getFromSecureStorage("phoneNumber");

    addOrder(
      {
        order: {
          Client: {
            FullName: Boolean(profileInfo?.FullName)
              ? profileInfo?.FullName
              : "client",
            phoneNumber: phone,
            address: {
              name: Boolean(addressStore?.name)
                ? addressStore?.name
                : selectedAddress?.name,
              latitude: Boolean(addressStore?.name)
                ? addressStore?.latitude
                : selectedAddress?.latitude,
              longtitude: Boolean(addressStore?.name)
                ? addressStore?.longtitude
                : selectedAddress?.longtitude,
            },
          },
          Store: {
            name:
              sellingType == "delivery"
                ? shortestLoaction?.store?.phoneNumber
                : currentStore?.store?.name,
            phoneNumber:
              sellingType == "delivery"
                ? shortestLoaction?.store?.phoneNumber
                : currentStore?.store?.phoneNumber,
          },
          OrderType: sellingType,
          deliveryFees:
            sellingType == "delivery" ? (distanceToStore > 7 ? 7 : 3) : 0,
          totalCost:
            sellingType == "delivery"
              ? totalPriceInBasket(
                  stateProducts,
                  extraStateSelector,
                  distanceToStore
                )
              : totalPriceInBasket(stateProducts, extraStateSelector),
          Status: "NOTASSIGNED",
          isPaid: false,
        },

        orderLine: {
          product: stateProducts,
          extras: Boolean(extraStateSelector) ? extraStateSelector : [],
        },
      },
      token
    )
      .then((response) => {
        setLoadingPayement(false);

        if (!response?.success && response.status == 500) {
          setScreenRedirection("RootPanierCycle");
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setErrorState(true);
          setErrorMessage(response?.message);
          return;
        }

        if (response?.success) {
          const order = response?.content;

          setPayementSuccess(true);

          try {
            store.dispatch({
              type: "invoiceSlice/setInvoice",
              payload: { order },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
          try {
            store.dispatch({
              type: "orderSlice/delete",
              payload: { selectedPiza: {} },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
          setValidPayement(false);
          setTimeout(() => {
            navigation.navigate("Commandes", {
              screen: "AcceptedScreen",
              params: { fromWhere: "Panier" },
            });
          }, 2000);
        }
      })
      .catch((error) => {
        setLoadingPayement(false);

        console.log(error);
      });
  };

  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const extraStateSelector = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  const activeStores = useSelector(
    (state: Storage) => state?.entities?.activeStoresSlice?.activeStores
  );

  useEffect(() => {
    if (sellingType == "delivery") {
      if (!modePayement) {
        if (totalPrice(stateProducts, distanceToStore) > sold) {
          setModePayement(true);
          return;
        }
      } else {
        return;
      }
    } else {
      if (!modePayement) {
        if (totalPricePickup(stateProducts) > sold) {
          return;
        }
      } else {
        setModePayement(false);
      }
    }
  }, [
    isFocused,
    totalPricePickup(stateProducts),
    totalPrice(stateProducts, distanceToStore),
  ]);

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      {payementSuccess ? (
        <View
          testID="ValidPayement-container-test-id"
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon
            name="checkcircle"
            size={68}
            color={themeColors.validPayement}
          />
          {modePayement ? (
            <AppText fontSize={18} fontWeight={600}>
              Order Placed successfuly
            </AppText>
          ) : (
            <AppText fontSize={18} fontWeight={600}>
              Payement effectué avec succès
            </AppText>
          )}
        </View>
      ) : (
        <View style={{ flex: 1, backgroundColor: "white" }}>
          <View
            testID="PanierScreen-container-test-id"
            style={styles.container}
          >
            {successTransfer ? (
              <ModalNotification
                message={successMessage}
                title="success"
                setShowSuccess={setSuccessTransfer}
              />
            ) : null}
            {errorState ? (
              <ModalNotificationError
                title="error"
                message={errorMessage}
                setShowError={setErrorState}
              />
            ) : null}

            <View testID="panier-header-test-id" style={styles.header}>
              <PanierHeader title="Panier" />
            </View>

            {!loading ? (
              status.toUpperCase() == "VALID" || status.toUpperCase() == "" ? (
                stateProducts?.length > 0 || extraStateSelector?.length > 0 ? (
                  <View style={{ width: "100%", alignSelf: "center" }}>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        width: WINDOW_WIDTH,
                        paddingHorizontal: 15,
                        alignItems: "center",
                      }}
                    >
                      <AppText
                        fontSize={14}
                        fontWeight={400}
                        style={{ justifyContent: "center" }}
                      >
                        {quantityInBasket(stateProducts, extraStateSelector)}{" "}
                        Produits
                      </AppText>
                      <Pressable
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                        onPress={viderPanierAction}
                      >
                        <AppText
                          color="#CC4242"
                          fontSize={12}
                          fontWeight={400}
                          style={{ lineHeight: 18 }}
                        >
                          vider le panier
                        </AppText>
                      </Pressable>
                    </View>
                    <View
                      testID="panier-card-test-id"
                      style={[
                        Boolean(statusUser) &&
                        (Boolean(addressStore?.name) ||
                          Boolean(selectedAddress?.name))
                          ? { height: "47%", marginBottom: 15 }
                          : { height: "53%", marginBottom: 10 },
                        { width: "100%" },
                      ]}
                    >
                      <PanierContentCard
                        ExtraListState={extraStateSelector}
                        ProductListState={stateProducts}
                        deliveryDistance={distanceToStore}
                      />
                    </View>
                    {Boolean(statusUser) &&
                    (Boolean(addressStore?.name) ||
                      Boolean(selectedAddress?.name)) ? (
                      <LinearGradient
                        colors={
                          checkIfActive(activeStores)
                            ? ["#808080", "#D0D0D0"]
                            : sellingType == "delivery"
                            ? ["#156D58", "#159B7B"]
                            : ["#156D58", "#159B7B"]
                        }
                        style={[
                          Boolean(statusUser) &&
                          (Boolean(addressStore?.name) ||
                            Boolean(selectedAddress?.name))
                            ? { height: "47%" }
                            : { height: "47%" },
                          {
                            backgroundColor: "rgba(21, 155, 123, 0.8)",
                            borderRadius: 16,
                            zIndex: 0,
                          },
                        ]}
                      >
                        <View
                          style={{
                            height: "100%",
                            paddingVertical: 15,
                            borderRadius: 16,
                            zIndex: 2,
                          }}
                        >
                          <View style={{ height: "20%", marginBottom: 10 }}>
                            <ValidateAddress
                              setModelHiddenAddress={setModelHiddenAddress}
                              setModalSwitch={setModalSwitch}
                            />
                          </View>
                          <View
                            testID="modePayement-test-id"
                            style={{
                              height: "20%",
                              justifyContent: "flex-start",
                            }}
                          >
                            {sellingType == "delivery" ? (
                              <ModePayementCard
                                setModePayement={setModePayement}
                                modePayement={modePayement}
                                deliveryDistance={distanceToStore}
                              />
                            ) : (
                              <ModePayementCardPickup
                                setModePayement={setModePayement}
                                modePayement={modePayement}
                                deliveryDistance={distanceToStore}
                              />
                            )}
                          </View>
                          <View
                            testID="btn-next-test-id"
                            style={{
                              justifyContent: "center",
                              height: "35%",
                            }}
                          >
                            {loadingPayement ? (
                              <AnimatedLottieView
                                source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                                autoPlay
                                loop
                                style={{
                                  alignSelf: "center",
                                  width: "100%",
                                  height: "50%",
                                  justifyContent: "center",
                                }}
                              />
                            ) : (
                              <AppButton
                                disabled={
                                  checkIfActive(activeStores) ? true : false
                                }
                                onPress={() => payer()}
                                title={"Passer la commande"}
                                color={themeColors.primaryColor}
                                textColor={
                                  (sellingType != "delivery" &&
                                    totalPricePickup(stateProducts) > sold) ||
                                  checkIfActive(activeStores)
                                    ? "#AAAAAA"
                                    : "#CC4242"
                                }
                                fontSize={16}
                                fontWeigth={600}
                                style={[
                                  totalPricePickup(stateProducts) > sold
                                    ? {}
                                    : {},
                                  styles.nextbtn,
                                ]}
                                width="49%"
                              />
                            )}
                            {checkIfActive(activeStores) ? (
                              <AppText
                                style={{
                                  width: "100%",
                                  textAlign: "center",
                                  marginTop: 3,
                                }}
                                color="#CA4141"
                              >
                                Aucun store n'est disponible{" "}
                              </AppText>
                            ) : (
                              <></>
                            )}
                          </View>
                        </View>
                      </LinearGradient>
                    ) : (
                      <LinearGradient
                        // Button Linear Gradient
                        colors={
                          sellingType == "delivery"
                            ? ["#156D58", "#159B7B"]
                            : ["#156D58", "#159B7B"]
                        }
                        style={{
                          height: "50%",
                          // backgroundColor: "rgba(21, 155, 123, 0.8)",
                          paddingVertical: 15,
                          borderRadius: 16,
                          zIndex: 0,
                          justifyContent: "flex-start",
                        }}
                      >
                        <AppText
                          style={{ textAlign: "center", marginBottom: 10 }}
                        >
                          Ajouter l'adresse de la livraison pour passer la
                          commande!{" "}
                        </AppText>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            paddingHorizontal: 15,
                          }}
                        >
                          <Pressable
                            style={{
                              paddingVertical: 5,
                              paddingHorizontal: 15,
                              backgroundColor: "#FFDF9F",
                              borderRadius: 500,
                              justifyContent: "center",
                            }}
                            onPress={() =>
                              Boolean(statusUser)
                                ? doGetLocation()
                                : navigation.navigate("Login")
                            }
                          >
                            <AppText fontSize={14} fontWeight={400}>
                              Détecter ma position
                            </AppText>
                          </Pressable>
                          <Pressable
                            style={{
                              padding: 10,
                              backgroundColor: "#E1F2EE",
                              borderRadius: 500,
                              justifyContent: "center",
                            }}
                            onPress={() =>
                              Boolean(statusUser)
                                ? setModelHiddenAddress(true)
                                : navigation.navigate("Login")
                            }
                          >
                            <AppText fontSize={14} fontWeight={600}>
                              Ajouter une adresse
                            </AppText>
                          </Pressable>
                        </View>
                      </LinearGradient>
                    )}
                  </View>
                ) : (
                  <View style={{ height: "100%", width: "100%" }}>
                    <View style={{ flex: 0.5 }}>
                      <AppText
                        style={{ alignSelf: "center" }}
                        fontWeight={500}
                        fontSize={14}
                      >
                        Votre panier est vide{" "}
                      </AppText>
                    </View>
                    <View
                      style={{
                        flex: 2,
                        width: "100%",
                        justifyContent: "center",
                        alignSelf: "center",
                        alignItems: "center",
                      }}
                    >
                      <LottieView
                        source={require("./../assets/lottie-animations/Animation-boo.json")}
                        autoPlay
                        loop
                        style={{ alignSelf: "center" }}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() =>
                          sellingType == "delivery"
                            ? navigation.navigate("RootPizzaCycle", {
                                screen: "Home",
                              })
                            : navigation.navigate("RootPizzaCycle", {
                                screen: "PizzaStore",
                              })
                        }
                        title={"Commander"}
                        color={themeColors.primaryColor}
                        textColor={themeColors.TextColor}
                        fontSize={16}
                        fontWeigth="600"
                        style={styles.commandercontainer}
                        width="49%"
                      />
                    </View>
                  </View>
                )
              ) : status.toUpperCase() == "BLOCKED" ? (
                <View>
                  <View style={{ height: "100%", width: "100%" }}>
                    <AppText style={{ alignSelf: "center" }} fontSize={18}>
                      Votre compte est bloquéee{" "}
                    </AppText>
                    <View
                      style={{
                        height: "40%",
                        width: "100%",
                        justifyContent: "center",
                        alignSelf: "center",
                        alignItems: "center",
                      }}
                    >
                      <LottieView
                        source={require("./../assets/lottie-animations/blocked.json")}
                        autoPlay
                        loop
                        style={{ alignSelf: "center" }}
                      />
                    </View>
                    <AppButton
                      testID="submit-button-test-id"
                      onPress={() =>
                        navigation.navigate("RootPizzaCycle", {
                          screen: "Home",
                        })
                      }
                      title={"Appeler nous"}
                      color={themeColors.primaryColor}
                      textColor={themeColors.TextColor}
                      fontSize={20}
                      fontWeigth="700"
                      style={styles.commandercontainer}
                      width="49%"
                    />
                  </View>
                </View>
              ) : (
                <View style={{ height: "100%", width: "100%" }}>
                  <AppText
                    style={{ alignSelf: "center" }}
                    fontWeight={500}
                    fontSize={16}
                  >
                    Votre panier est vide{" "}
                  </AppText>
                  <View
                    style={{
                      height: "40%",
                      width: "100%",
                      justifyContent: "center",
                      alignSelf: "center",
                      alignItems: "center",
                    }}
                  >
                    <LottieView
                      source={require("./../assets/lottie-animations/Animation-boo.json")}
                      autoPlay
                      loop
                      style={{ alignSelf: "center" }}
                    />
                  </View>
                  <AppButton
                    testID="submit-button-test-id"
                    onPress={() =>
                      navigation.navigate("RootPizzaCycle", {
                        screen: "Home",
                      })
                    }
                    title={"Commander"}
                    color={themeColors.primaryColor}
                    textColor={themeColors.TextColor}
                    fontSize={20}
                    fontWeigth="600"
                    style={styles.commandercontainer}
                    width="49%"
                  />
                </View>
              )
            ) : (
              <>
                <AnimatedLottieView
                  source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                  autoPlay
                  loop
                  style={{
                    alignSelf: "center",
                    width: "100%",
                    height: "50%",
                    justifyContent: "center",
                  }}
                />
              </>
            )}
          </View>

          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={modalSwitch}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalSwitch setModalSwitch={setModalSwitch} />
            </Modal>
          </View>
          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={errorZone}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalHorsZone
                title="Attention"
                message="votre position est hors la zone de livraison"
                setShowModal={setErrorZone}
              />
            </Modal>
          </View>

          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={validPayement}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalPayementPermission
                setValidation={setValidPayement}
                profileInfo={profileInfo}
                shortestLoaction={shortestLoaction}
                currentStore={currentStore}
                distanceToStore={distanceToStore}
                selectedAddress={selectedAddress}
                setErrorZone={setErrorZone}
                setPayementSuccess={setPayementSuccess}
                setErrorState={setErrorState}
                setErrorMessage={setErrorMessage}
              />
            </Modal>
          </View>
          <View testID="Pizza-default-modal-edit-address-test-id">
            <Modal
              visible={modelHiddenAddress}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
            </Modal>
          </View>
          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={emptyBasketModal}
              transparent={true}
              animationType="fade"
            >
              <ModalViderBasket setModalSwitch={setEmptyBasketModal} />
            </Modal>
          </View>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },

  header: {
    height: "12%",
    marginBottom: 20,
  },
  head: {
    height: "10%",
  },
  orderTitle: {
    height: "5%",
    justifyContent: "center",
    alignItems: "center",
  },

  nextbtn: {
    height: WINDOW_HEIGHT * 0.065,
    width: "90%",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
    borderColor: themeColors.btnGreen,
  },
  commandercontainer: {
    height: 50,
    width: "90%",
    borderRadius: 9,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.yellowGold,
  },
});
