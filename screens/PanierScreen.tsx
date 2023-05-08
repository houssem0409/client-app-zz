import React, { useEffect, useState } from "react";
import { StyleSheet, View, Modal, Pressable } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { Panier, Product } from "../utils/mock/PizzaClientDataList";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import ModePayementCard from "../components/card/ModePayementCard";
import PanierContentCard from "../components/card/PanierContentCard";
import { user } from "../utils/mock/IngrediantFakeData";
import { addOrder } from "../services/Order.service";
import { useIsFocused } from "@react-navigation/native";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getProfileInfo, getSolde } from "../services/User.service";
import { distance, quantityInBasket, totalPrice } from "../utils";
import { useSelector, useStore } from "react-redux";
import Geocoder from "react-native-geocoding";
import { Store } from "redux";
import HomeHeader from "../components/headers/HomeHeader";
import ModalSwitch from "../components/modals/ModalSwitch";
import { getAllStores, transferToStore } from "../services/Store.service";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import LottieView from "lottie-react-native";
import Icon from "react-native-vector-icons/AntDesign";

import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import Address from "../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import PanierHeader from "../components/headers/PanierHeader";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import ModalPayementPermission from "../components/modals/ModalPayementPermission";
import { flatMap } from "lodash";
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
export const PanierScreen = ({ navigation }: any): React.ReactElement => {
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modePayement, setModePayement] = useState<boolean>(true);
  const [successTransfer, setSuccessTransfer] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [distanceToStore, setDistanceToStore] = useState(0);
  const [validationPayement, setValidationPayement] = useState<Boolean>(false);
  const [showModePayement, setShowModePayement] = useState<Boolean>(false);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [payementSuccess, setPayementSuccess] = useState<boolean>(false);
  const [selectedAddress, setSelectedAddress] = useState<Address>();
  const store = useStore() as Store;

  const [validPayement, setValidPayement] = useState(false);
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const [panierState, setPanierState] = useState<Panier>(user.panier);
  const [ProductListState, setProductListState] = useState<Product[]>(
    panierState.product
  );
  const [successOrder, setSuccessOrder] = useState(false);
  const [modalSwitch, setModalSwitch] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [errorState, setErrorState] = useState(false);
  const [shortestLoaction, setShortestLoaction] = useState<CStore>();
  const state = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );
  const [accountStatus, setAccountStatus] = useState("");
  const [errorZone, setErrorZone] = useState(false);
  const currentStore = useSelector(
    (state: Storage) => state.entities.storeSlice.store
  );
  const location = useSelector(
    (state: Storage) => state.entities.locationSlice.user
  );
  Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");

  const getStatusAccount = async (): Promise<string> => {
    const data = await getFromSecureStorage("accountStatus");
    return data;
  };
  console.log("shquxisdxu *********************", validPayement);

  const status = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

  const isFocused = useIsFocused();

  console.log(distanceToStore);

  const doGetProfileInfo = async (): Promise<void> => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    getProfileInfo(phone, token)
      .then((response) => {
        if (response.success) {
          setProfileInfo(response.content.client);
          if (response.content.client.adresses) {
            setSelectedAddress(
              response.content.client.adresses?.find(
                (addrs: Address) => addrs.isSelected == true
              )
            );
          } else if (location.latitude !== "" && location.longitude !== "") {
            getAddressFromApi(location.latitude, location.longtitude);
          } else {
            setErrorState(true);
            setErrorMessage("autoriser la localisation");
            return;
          }
        }
      })
      .catch((error) => {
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

      setSelectedAddress({
        name: result.results[0].formatted_address.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
      });
    } catch (error) {
      console.log("error get address from map ", error);
    }
  };
  const statusUser = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const OrderWithWallet = async (): Promise<void> => {
    if (statusUser == "") {
      setErrorState(true);
      setErrorMessage("vous devez connecter !");
      navigation.navigate("Login");
      return;
    }
    if (state.length > 0) {
      if (sellingType == "delivery") {
        if (distanceToStore > 14) {
          setErrorZone(true);
          return;
        }
        const token = await getFromSecureStorage("token");

        addOrder(
          {
            order: {
              Client: {
                FullName: profileInfo.FullName
                  ? profileInfo.FullName
                  : "client",
                phoneNumber: profileInfo.phoneNumber,
                address: {
                  name: selectedAddress?.name,
                  latitude: selectedAddress?.latitude,
                  longtitude: selectedAddress?.longtitude,
                },
              },
              Store: {
                name: shortestLoaction?.store?.name,
                phoneNumber: shortestLoaction?.store?.phoneNumber,
              },
              OrderType: "delivery",
              deliveryFees: distanceToStore > 7 ? 7 : 3,
              totalCost: totalPrice(state).toFixed(3),
              Status: "NOTASSIGNED",
              isPaid: true,
            },

            orderLine: { product: state },
          },
          token
        )
          .then((response) => {
            if (!response?.success && response.status == 500) {
              setNetworkError(true);
              return;
            }
            if (!response?.success) {
              setErrorState(true);
              setErrorMessage("probleme lors de l'annulation de la commande");
              return;
            }
            if (response?.success) {
              const order = response?.content;
              setSuccessOrder(true);
              try {
                store.dispatch({
                  type: "invoiceSlice/setInvoice",
                  payload: { order },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              try {
                store.dispatch({
                  type: "orderSlice/delete",
                  payload: { selectedPiza: {} },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              } finally {
                setPayementSuccess(true);
                setTimeout(() => {
                  navigation.navigate("Commandes", {
                    screen: "AcceptedScreen",
                  });
                }, 3000);
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      } else {
        const token = await getFromSecureStorage("token");
        addOrder(
          {
            order: {
              Client: {
                FullName:
                  typeof profileInfo?.FullName != "undefined"
                    ? profileInfo?.FullName
                    : "client",
                phoneNumber: profileInfo?.phoneNumber,
                address: {
                  name: selectedAddress?.name,
                  latitude: selectedAddress?.latitude,
                  longtitude: selectedAddress?.longtitude,
                },
              },
              Store: {
                name: currentStore?.store?.name,
                phoneNumber: currentStore?.store?.phoneNumber,
              },
              OrderType: "pickup",
              deliveryFees: 0,
              totalCost: totalPrice(state).toFixed(3),
              Status: "NOTASSIGNED",
              isPaid: true,
            },

            orderLine: { product: state },
          },
          token
        )
          .then((response) => {
            const order = response?.content;

            if (!response?.success && response.status == 500) {
              setNetworkError(true);
              return;
            }
            if (!response?.success) {
              setErrorState(true);
              setErrorMessage("problème lors de l'annulation de la commande");
              return;
            }
            if (response?.success) {
              setSuccessOrder(true);

              try {
                store.dispatch({
                  type: "invoiceSlice/setInvoice",
                  payload: { order },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              try {
                store.dispatch({
                  type: "orderSlice/delete",
                  payload: { selectedPiza: {} },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              } finally {
                setPayementSuccess(true);
                setTimeout(() => {
                  navigation.navigate(
                    "Commandes",
                    {
                      screen: "AcceptedScreen",
                    },
                    { fromWhere: "Panier" }
                  );
                }, 3000);
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } else {
      return;
    }
  };

  console.log(payementSuccess);

  const orderWithoutWallet = async (): Promise<void> => {
    if (statusUser == "") {
      setErrorState(true);
      setErrorMessage("vous devez connecter !");
      navigation.navigate("Login");

      return;
    }

    if (state.length > 0) {
      if (sellingType == "delivery") {
        if (distanceToStore > 14) {
          setErrorZone(true);
          return;
        }
        const token = await getFromSecureStorage("token");

        addOrder(
          {
            order: {
              Client: {
                FullName: profileInfo.phoneNumber
                  ? profileInfo.phoneNumber
                  : "client",
                phoneNumber: profileInfo.phoneNumber,
                address: {
                  name: selectedAddress?.name,
                  latitude: selectedAddress?.latitude,
                  longtitude: selectedAddress?.longtitude,
                },
              },
              Store: {
                name: shortestLoaction?.store?.name,
                phoneNumber: shortestLoaction?.store?.phoneNumber,
              },
              OrderType: "delivery",
              deliveryFees: distanceToStore > 7 ? 7 : 3,
              totalCost: totalPrice(state).toFixed(3),
              Status: "NOTASSIGNED",
              isPaid: false,
            },

            orderLine: { product: state },
          },
          token
        )
          .then((response) => {
            if (response.error) {
              setErrorState(true);
              setErrorMessage(response?.error?.message);
              return;
            }

            if (!response?.success && response.status == 500) {
              setNetworkError(true);
              return;
            }
            if (!response?.success) {
              setErrorState(true);
              setErrorMessage("error while canceling order");
              return;
            }

            if (response?.success) {
              const order = response?.content;

              setSuccessOrder(true);
              try {
                store.dispatch({
                  type: "invoiceSlice/setInvoice",
                  payload: { order },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              try {
                store.dispatch({
                  type: "orderSlice/delete",
                  payload: { selectedPiza: {} },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              } finally {
                setPayementSuccess(true);
                setTimeout(() => {
                  navigation.navigate("Commandes", {
                    screen: "AcceptedScreen",
                    params: { fromWhere: "Panier" },
                  });
                }, 3000);
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      } else {
        const token = await getFromSecureStorage("token");

        addOrder(
          {
            order: {
              Client: {
                FullName:
                  typeof profileInfo?.FullName != "undefined"
                    ? profileInfo?.FullName
                    : "client",
                phoneNumber: profileInfo.phoneNumber,
                address: {
                  name: selectedAddress?.name,
                  latitude: selectedAddress?.latitude,
                  longtitude: selectedAddress?.longtitude,
                },
              },
              Store: {
                name: currentStore?.store?.name,
                phoneNumber: currentStore?.store?.phoneNumber,
              },
              OrderType: "pickup",
              deliveryFees: 0,
              totalCost: totalPrice(state).toFixed(3),
              Status: "NOTASSIGNED",
              isPaid: false,
            },

            orderLine: { product: state },
          },
          token
        )
          .then((response) => {
            const order = response?.content;
            if (response.error) {
              setErrorState(true);
              setErrorMessage(response?.error?.message);
              return;
            }
            if (!response?.success && response.status == 500) {
              setNetworkError(true);
              return;
            }
            if (!response?.success) {
              setErrorState(true);
              setErrorMessage("error while canceling order");
              return;
            }
            if (response?.success) {
              setSuccessOrder(true);

              try {
                store.dispatch({
                  type: "invoiceSlice/setInvoice",
                  payload: { order },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              try {
                store.dispatch({
                  type: "orderSlice/delete",
                  payload: { selectedPiza: {} },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              } finally {
                setPayementSuccess(true);
                setTimeout(() => {
                  navigation.navigate("Commandes", {
                    screen: "AcceptedScreen",
                  });
                }, 3000);
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } else {
      return;
    }
  };

  const transferMoney = async (): Promise<void> => {
    if (statusUser == "") {
      navigation.navigate("Login");

      return;
    }
    if (sellingType == "pickup") {
      if (
        !Boolean(currentStore?.store?.phoneNumber) ||
        !Boolean(currentStore?.publicKey)
      ) {
        setErrorState(true);
        setErrorMessage("manque store info!");
        return;
      }
      if (!Boolean(profileInfo.phoneNumber)) {
        setErrorState(true);
        setErrorMessage("Vous n'etes pas connecter!");
        return;
      }
    }

    if (!modePayement) {
      const publicKey = await getFromSecureStorage("publicKey");
      const privateKey = await getFromSecureStorage("privateKey");
      const amount = totalPrice(state);
      const reciverPublicKey = shortestLoaction?.publicKey;
      const token = await getFromSecureStorage("token");
      if (
        !Boolean(shortestLoaction?.publicKey) ||
        !Boolean(shortestLoaction?.store.phoneNumber)
      ) {
        setErrorState(true);
        setErrorMessage("manque store info!");
        return;
      }
      if (!Boolean(profileInfo?.phoneNumber)) {
        setErrorState(true);
        setErrorMessage("Vous n'etes pas connecter!");
        return;
      }
      if (!Boolean(profileInfo?.phoneNumber)) {
        setErrorState(true);
        setErrorMessage("Vous n'etes pas connecter!");
        return;
      }
      if (sellingType == "delivery" && distanceToStore > 14) {
        setErrorZone(true);
        return;
      }
      transferToStore(
        {
          senderPublicKey: publicKey,
          senderPrivateKey: privateKey,
          receiverPublicKey: reciverPublicKey,
          amount: amount,
        },
        token
      )
        .then((response) => {
          if (response.error) {
            setErrorState(true);
            setErrorMessage(response?.error?.message);
            return;
          }
          if (!response?.success && response.status == 500) {
            setNetworkError(true);
            return;
          }
          if (!response?.success) {
            setErrorState(true);
            setErrorMessage("error while canceling order");
            return;
          }
          if (!response.success) {
            setNetworkError(true);
            setErrorMessage(response?.message);
            return;
          } else {
            OrderWithWallet();
            setSuccessTransfer(true);
            setSuccessMessage(response.message);
          }
        })
        .catch((error) => {
          console.log("catch tarnsfer money error", error);
        });
    } else {
      if (
        !Boolean(shortestLoaction?.publicKey) ||
        !Boolean(shortestLoaction?.store.phoneNumber)
      ) {
        setErrorState(true);
        setErrorMessage("manque store info!");
        return;
      }
      if (!Boolean(profileInfo?.phoneNumber)) {
        setErrorState(true);
        setErrorMessage("Vous n'etes pas connecter!");
        return;
      }
      orderWithoutWallet();
    }
  };
  const gettWalletSolde = async (): Promise<void> => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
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
    (state: Storage) => state.entities.locationSlice
  );

  const currentAddress = useSelector(
    (state: Storage) => state.entities.addressSlice.address
  );
  function getTheNearestStore(): void {
    let shortestDistance = Infinity;
    let closestLocation = null;
    getAllStores().then((response) => {
      if (!response?.success && response.status == 500) {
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
          if (currentAddress.name != "") {
            const d = distance(
              currentAddress?.latitude,
              currentAddress?.longtitude,
              location.store?.adresses.latitude,
              location.store?.adresses.longtitude
            );
            if (d < shortestDistance) {
              shortestDistance = d;
              closestLocation = location;
            }
          } else if (stateLocation.user.latitude != "") {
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
            setErrorState(true);
            setErrorMessage("activer localisation !");
            return;
          }
        });
        setDistanceToStore(shortestDistance);
        setShortestLoaction(closestLocation);
      }
    });
  }

  useEffect(() => {
    getStatusAccount().then((res) => {
      if (res != null) {
        if (res.toUpperCase() == "VALID") {
          setAccountStatus("VALID");
        } else if (res.toUpperCase() == "BLOCKED") {
          setAccountStatus("BLOCKED");
        } else {
          setAccountStatus("");
        }
      }
    });
    gettWalletSolde();
    setProductListState(state);
    doGetProfileInfo();
    getTheNearestStore();

    return () => setPayementSuccess(false);
  }, [isFocused]);

  const viderPanier = (): void => {
    try {
      store.dispatch({
        type: "orderSlice/delete",
        payload: { selectedPiza: {} },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  const payer = () => {
    if (!modePayement) {
      setValidPayement(true);
    } else {
      transferMoney();
    }
  };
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
            <AppText fontSize={18} fontWeight={700}>
              Order Placed successfuly
            </AppText>
          ) : (
            <AppText fontSize={18} fontWeight={700}>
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

            {status.toUpperCase() == "VALID" || status.toUpperCase() == "" ? (
              state.length > 0 ? (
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
                      {quantityInBasket(state)} Produits
                    </AppText>
                    <Pressable
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                      onPress={viderPanier}
                    >
                      <AppText
                        color="red"
                        fontSize={14}
                        fontWeight={400}
                        style={{ marginRight: 5 }}
                      >
                        vider le panier
                      </AppText>
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          borderRadius: 500,
                          backgroundColor: "#F6F2DD",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <DeleteIcon name="delete" size={22} />
                      </View>
                    </Pressable>
                  </View>
                  <View
                    testID="panier-card-test-id"
                    style={{ height: "60%", width: "100%" }}
                  >
                    <PanierContentCard
                      ProductListState={state}
                      deliveryDistance={distanceToStore}
                    />
                  </View>
                  <View
                    testID="modePayement-test-id"
                    style={{
                      height: "16%",
                      justifyContent: "flex-end",
                    }}
                  >
                    <ModePayementCard
                      setModePayement={setModePayement}
                      modePayement={modePayement}
                    />
                  </View>
                  <View
                    testID="btn-next-test-id"
                    style={{
                      height: "8%",
                      justifyContent: "space-evenly",
                      marginTop: 10,
                    }}
                  >
                    <AppButton
                      onPress={() => payer()}
                      title={"Passer la commande"}
                      color={themeColors.primaryColor}
                      textColor={themeColors.whiteColor}
                      fontSize={16}
                      fontWeigth={600}
                      style={styles.nextbtn}
                      width="49%"
                    />
                  </View>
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
                        navigation.navigate("RootPizzaCycle", {
                          screen: "Home",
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
            )}
          </View>

          <View testID="modal-test-id">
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
              <ModalNotificationHors
                title="Attention"
                message="votre position est hors la zone de livraison"
                setShowModal={setErrorZone}
              />
            </Modal>
          </View>
          <View testID="Pizza-order-screen-modal-switch-test-id">
            <Modal
              visible={networkError}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalNotificationHors
                title="Réseau"
                message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
                setShowModal={setNetworkError}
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
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    backgroundColor: themeColors.btnGreen,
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
