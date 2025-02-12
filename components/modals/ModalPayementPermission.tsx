import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import { useSelector, useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import React, { useState } from "react";
import { NavigationContext } from "@react-navigation/native";
import { addOrderWithPayement } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import {
  deliveryFeesCalculate,
  deliveryFeesCalculateCustom,
  totalPrice,
  totalPriceInBasket,
} from "../../utils";
import AnimatedLottieView from "lottie-react-native";
interface props {
  setValidation: (arg: boolean) => void;
  transfer: () => void;
}

const ModalPayementPermission = ({
  setValidation,
  setErrorState,
  setErrorMessage,
  profileInfo,
  shortestLoaction,
  currentStore,
  setPayementSuccess,
  selectedAddress,
  distanceToStore,
  setErrorZone,
  isFirstOrder
}: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const state = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const extraState = useSelector(
    (state: Storage) => state?.entities?.orderSlice.extra
  );

  const { sellingType, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
  const [loading, setLoading] = useState(false);
  const sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const store = useStore() as Store;
  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const extraStateSelector = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );
  const currentLocation = useSelector((state : Storage) => state?.entities?.locationSlice?.user)

  const addOrderWithWallet = async () => {
    setLoading(true);
    const token = await getFromSecureStorage("token");
    const publicKey = await getFromSecureStorage("publicKey");
    const privateKey = await getFromSecureStorage("privateKey");
    const phone = await getFromSecureStorage("phoneNumber");
    addOrderWithPayement(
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
                : currentLocation?.name
                ? currentLocation?.name
                : selectedAddress?.name,
              latitude: Boolean(addressStore?.name)
                ? addressStore?.latitude
                : currentLocation?.name
                ? currentLocation?.latitude
                : selectedAddress?.latitude,
              longtitude: Boolean(addressStore?.longtitude)
                ? addressStore?.longtitude
                :currentLocation?.name
                ? currentLocation?.longtitude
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
            sellingType == "delivery" && !isFirstOrder
              ? deliveryFeesCalculateCustom(distanceToStore , shortestLoaction).fees
              : 0,
          totalCost:
            sellingType == "delivery" && !isFirstOrder
              ? totalPriceInBasket(state, extraStateSelector, distanceToStore)
              : totalPriceInBasket(state, extraStateSelector),
          Status: "NOTASSIGNED",
          isPaid: false,
        },

        orderLine: {
          product: state,
          extras: Boolean(extraStateSelector) ? extraStateSelector : [],
        },
        publicKey: publicKey,
        privateKey: privateKey,
      },
      token
    )
      .then((response) => {
        setLoading(false);

        if (!response?.success && response.status == 500) {
          setValidation(false);
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setValidation(false);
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
          setValidation(false);
          setTimeout(() => {
            navigation.navigate("Commandes", {
              screen: "AcceptedScreen",
              params: { fromWhere: "Panier" },
            });
          }, 2000);
        }
      })
      .catch((error) => {
        setLoading(false);
        setValidation(false);
        setErrorState(true);
        setErrorMessage("erreur de serveur");

        console.log(error);
      });
  };
  const doDisAgree = () => {
    setValidation(false);
  };
  const doAggree = () => {
    if (
      sellingType == "delivery" &&
      deliveryFeesCalculateCustom(
        distanceToStore,
        shortestLoaction?.store?.deliveryFees
      ).outOfZone
    ) {
      setValidation(false);
      setErrorZone(true);
      return;
    }
    addOrderWithWallet();
  };

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heightContainer}>
        <View style={styles.container}>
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
          <View style={styles.body}>
            <AppText
              color="black"
              style={styles.bodyTxt}
              fontSize={16}
              fontWeight={400}
            >
              En acceptant le paiement , vous allez
            </AppText>
            <AppText
              color="black"
              style={styles.bodyTxt2}
              fontSize={16}
              fontWeight={400}
            >
              accepter la commande .
            </AppText>
            <AppText
              color="black"
              style={styles.bodyTxt3}
              fontSize={16}
              fontWeight={400}
            >
              Votre solde: {sold?.toFixed(3)}
            </AppText>
            <AppText
              color="black"
              style={styles.bodyTxt4}
              fontSize={16}
              fontWeight={400}
            >
              Montant:{" "}
              <AppText style={{ color: "green" }} color="green">
                {sellingType == "delivery"
                  ? totalPriceInBasket(state, extraState, distanceToStore)
                  : totalPriceInBasket(state, extraState)}
              </AppText>
            </AppText>
          </View>
          {loading ? (
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={styles.animationStyle}
            />
          ) : (
            <View style={styles.footer}>
              {loading ? (
                <></>
              ) : (
                <Pressable
                  style={styles.pressableCancel}
                  onPress={() => doDisAgree()}
                >
                  <AppText>Annuler</AppText>
                </Pressable>
              )}
              {loading ? (
                // valider
                <AnimatedLottieView
                  source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                  autoPlay
                  loop
                  style={styles.animationStyle}
                />
              ) : (
                <Pressable style={styles.btnConfirm} onPress={() => doAggree()}>
                  <AppText>Confirmer</AppText>
                </Pressable>
              )}
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  heightContainer: {
    height: "70%",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "50%",
    alignSelf: "center",
    marginBottom: "20%",
  },
  container: {
    height: 227,
    width: 376,
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
    paddingVertical: 15,
  },
  body: {
    width: "80%",
    alignSelf: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  pressableCancel: {
    width: "40%",
    height: "60%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  animationStyle: {
    alignSelf: "center",
    width: "20%",
    height: "40%",
    justifyContent: "center",
  },
  btnConfirm: {
    width: "40%",
    height: "60%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  bodyTxt: {
    alignSelf: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  bodyTxt2: {
    alignSelf: "center",
    justifyContent: "center",
    textAlign: "center",
    marginBottom: 10,
  },
  bodyTxt3: {
    alignSelf: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  bodyTxt4: {
    alignSelf: "center",
    justifyContent: "center",
    textAlign: "center",
  },
});

export default ModalPayementPermission;
