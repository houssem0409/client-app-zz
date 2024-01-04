import { Pressable, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import { useSelector, useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import React, { useState } from "react";
import { NavigationContext } from "@react-navigation/native";
import { addOrderWithPayement } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { totalPrice, totalPriceInBasket } from "../../utils";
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
              ? totalPrice(state, distanceToStore)
              : totalPrice(state),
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
    if (sellingType == "delivery" && distanceToStore > 15) {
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
              Votre solde: {sold.toFixed(3)} DT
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
                {sellingType == "delivery"
                  ? totalPriceInBasket(state, extraState, distanceToStore)
                  : totalPriceInBasket(state, extraState)}
                DT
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
            {loading ? (
              <AnimatedLottieView
                source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  width: "20%",
                  height: "40%",
                  justifyContent: "center",
                }}
              />
            ) : (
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
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default ModalPayementPermission;
