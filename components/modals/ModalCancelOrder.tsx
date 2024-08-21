import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";
import { useSelector } from "react-redux";

import AppText from "../Buttons/AppText";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import React, { useState } from "react";
import { cancelOrderRefund } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import AnimatedLottieView from "lottie-react-native";

interface props {
  setModalSwitch: (arg: boolean) => void;
  setErrorCancel: (arg: boolean) => void;
  setErrorMessage: (arg: string) => void;
  setSuccess: (arg: boolean) => void;
  setSuccessMessage: (arg: string) => void;
  setLastStatus: (args: any) => void;
}

const ModalCancelOrder = ({
  setModalSwitch,
  setErrorCancel,
  setErrorMessage,
  setSuccess,
  setSuccessMessage,
  setLastStatus,
}: props) => {
  React.useContext(AppContext) as AppContextType;
  const state = useSelector(
    (state: Storage) => state?.entities?.invoiceSlice?.product
  );
  const [loadingCancel, setLoadingCancel] = useState(false);
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const cancelOrder = async () => {
    console.log("yess ooo");

    setLoadingCancel(true);
    const token = await getFromSecureStorage("token");
    console.log("ttt", token);

    cancelOrderRefund(token, state?.order?.Order?.id)
      .then((response) => {
        setLoadingCancel(false);

        if (!response?.success && response.status == 500) {
          setModalSwitch(false);

          setScreenRedirection("Commandes");
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setModalSwitch(false);
          setErrorCancel(true);
          setErrorMessage("error while canceling order");
          return;
        }
        if (response.success) {
          setLastStatus({ status: "canceled", data: "" });

          setModalSwitch(false);
          setSuccess(true);
          setSuccessMessage("la commande est annulée");
        }
      })
      .catch((error) => {
        setLoadingCancel(false);

        console.log("error catch cancelling", error);
      });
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
      <View style={styles.heightContainer}>
        <View style={styles.container}>
          <View style={{ flex: 0.5 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
                lineHeight: 18,
              }}
            >
              <IconAnt name="warning" size={16} /> {"  "}
              Annulation de la commande!
            </AppText>
          </View>
          <View style={styles.body}>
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
          <View style={styles.footer}>
            <Pressable
              disabled={loadingCancel}
              style={styles.cancelbtn}
              onPress={() => doDisAgree()}
            >
              <AppText>Annuler</AppText>
            </Pressable>
            {loadingCancel ? (
              <AnimatedLottieView
                source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={styles.animationLoadStyle}
              />
            ) : (
              <Pressable style={styles.confirmbtn} onPress={() => doAggree()}>
                <AppText>Confirmer</AppText>
              </Pressable>
            )}
          </View>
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
    height: 200,
    width: 350,
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  body: {
    flex: 1,
    width: "80%",
    alignSelf: "center",
  },
  footer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  cancelbtn: {
    width: "40%",
    height: "60%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  confirmbtn: {
    width: "40%",
    height: "60%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  animationLoadStyle: {
    alignSelf: "center",
    width: "30%",
    height: "30%",
    justifyContent: "center",
  },
});

export default ModalCancelOrder;
