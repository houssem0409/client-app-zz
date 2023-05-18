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
import { cancelOrderRefund } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";

interface props {
  setModalSwitch: (arg: boolean) => void;
  setErrorCancel : (arg : boolean) => void;
  setErrorMessage : (arg : string) => void;
  setSuccess : (arg : boolean) => void;
  setSuccessMessage : (arg : string) => void;
}

const ModalCancelOrder = ({ setModalSwitch , setErrorCancel , setErrorMessage , setSuccess , setSuccessMessage }: props) => {
    React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product
  );
  const { sellingType, networkError, setNetworkError , screenRedirection , setScreenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const store = useStore() as Store;
  const cancelOrder = async () => {
    const token = await getFromSecureStorage("token");

    cancelOrderRefund(token, state?.order?.Order?.id)
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setModalSwitch(false)
          setScreenRedirection("Commandes")
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setModalSwitch(false)
          setErrorCancel(true);
          setErrorMessage("error while canceling order");
          return;
        }
        if (response.success) {
          setModalSwitch(false)
          setSuccess(true);
          setSuccessMessage("la commande est annulée");
        }
      })
      .catch((error) => {
        console.log("error catch cancelling", error);
      })
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    cancelOrder();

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
            height: 200,
            width: 350,
            backgroundColor: "white",
            marginBottom: "70%",
            borderRadius: 16,
            justifyContent: "space-evenly",
          }}
        >
          <View style={{ flex: 0.5 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
                lineHeight : 18
              }}
            >
              <IconAnt name="warning" size={16} /> {"  "}
              Annulation de la commande!
            </AppText>
          </View>
          <View style={{ flex: 1, width: "80%", alignSelf: "center" }}>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                marginTop: 20,
                textAlign: "center",
              }}
              fontSize={14}
              fontWeight={400}
            >
              Vous allez annuler la commande. vous voulez continuer?
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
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

export default ModalCancelOrder;
