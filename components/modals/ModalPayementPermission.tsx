import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { Props } from "react-native-confirmation-code-field/esm/CodeField";
import { addOrder } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { totalPrice } from "../../utils";
import { transferToStore } from "../../services/Store.service";

interface props {
  setValidation: (arg: boolean) => void;
  transfer: () => void;
}

const ModalPayementPermission = ({
  setValidation,
  setErrorState,
  setErrorMessage,
  setErrorZone,
  profileInfo,
  shortestLoaction,
  setSuccessOrder,
  currentStore,
  setPayementSuccess,
  selectedAddress,
  distanceToStore,
}: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const state = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );
  const stateOrder = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );  const statusUser = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
console.log("state ===>" , stateOrder.Order.orderNumber );

  const transferMoney = async () => {
    try {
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
          transactionId : state?.[0]?.id,
          note : `ZZ_Payement__${stateOrder?.Order?.orderNumber}`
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
          }
        })
        .catch((error) => {
          console.log("catch tarnsfer money error", error);
        });
    } finally {
      setValidation(false);
      setPayementSuccess(true);
      setTimeout(() => {
        navigation.navigate("Commandes", {
          screen: "AcceptedScreen",
          params: { fromWhere: "Panier" },
        });
      }, 3000);
    }
  };
  const store = useStore() as Store;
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
                FullName: profileInfo?.FullName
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

              // setSuccessOrder(true);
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
                transferMoney();
                setPayementSuccess(true);
                setValidation(false);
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
          })
          .finally(() => {
            setValidation(false);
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
                setValidation(false);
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

  const doDisAgree = () => {
    setValidation(false);
  };

  const doAggree = () => {
    orderWithoutWallet();
  };
  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View
        style={{
          height: "70%",
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50%",
          alignSelf: "center",
          marginBottom: "20%",
        }}
      >
        <View
          style={{
            height: 227,
            width: 376,
            backgroundColor: "white",
            marginBottom: "70%",
            borderRadius: 16,
            justifyContent: "space-evenly",
            paddingVertical: 15,
          }}
        >
          <View>
            <AppText
              color="#000"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginBottom: 15,
              }}
            >
              Confirmation de la commande
            </AppText>
          </View>
          <View style={{ width: "80%", alignSelf: "center" }}>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
              fontSize={16}
              fontWeight={400}
            >
              En acceptant le paiement , vous allez
            </AppText>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                textAlign: "center",
                marginBottom: 10,
              }}
              fontSize={16}
              fontWeight={400}
            >
              accepter la commande .
            </AppText>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
              fontSize={16}
              fontWeight={400}
            >
              Votre solde: {sold.toFixed(3)}
            </AppText>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
              fontSize={16}
              fontWeight={400}
            >
              Montant:{" "}
              <AppText style={{ color: "green" }} color="green">
                {totalPrice(state).toFixed(3)}{" "}
              </AppText>
            </AppText>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "flex-end",
            }}
          >
            <Pressable
              style={{
                width: "40%",
                height: "60%",
                backgroundColor: "#F0F0F0",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doDisAgree()}
            >
              <AppText>Annuler</AppText>
            </Pressable>
            <Pressable
              style={{
                width: "40%",
                height: "60%",
                backgroundColor: themeColors.yellowGold,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doAggree()}
            >
              <AppText>Confirmer</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ModalPayementPermission;
