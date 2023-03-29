import { NavigationContext } from "@react-navigation/native";
import React, { useState } from "react";
import { StyleSheet, View, Image, Modal, Pressable } from "react-native";
import { useSelector } from "react-redux";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import OrderAcceptedCard from "../components/card/OrderAcceptedCard";

import Facture from "../components/Facture";
import HomeHeader from "../components/headers/HomeHeader";
import { cancelOrderStatus } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
export const OrderAcceptedScreen = () => {
  const [modalhidden, setModalHidden] = useState(false);
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);
  const [success, setSuccess] = useState(false);
  const [errorCancel, setErrorCancel] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const state = useSelector(
    (state: any) => state.entities.invoiceSlice.product
  );

  const cancelOrder = async () => {
    const token = await getFromSecureStorage("token");

    cancelOrderStatus(
      { Status: OrderStatus.CANCELED },
      token,
      state?.order?.Order?.id
    )
      .then((response) => {
        if (!response?.success) {
          setErrorCancel(true);
          setErrorMessage("error while canceling order");
          return;
        }
        setSuccess(true);
        setSuccessMessage(response.message);
      })
      .catch((error) => {
        console.log("error catch cancelling", error);
      });
  };

  return (
    <View
      testID="OrderAccepted-container-test-id"
      style={{ flex: 1, backgroundColor: "white" }}
    >
      {success ? (
        <ModalNotification
          message={successMessage}
          title="success"
          setShowSuccess={setSuccess}
        />
      ) : null}
      {errorCancel ? (
        <ModalNotificationError
          title="error"
          setShowError={setErrorCancel}
          message={errorMessage}
        />
      ) : null}

      <View testID="screen-container-test-id" style={styles.container}>
        <View style={styles.header}>
          <HomeHeader showTotal={false} />
        </View>
        <View style={styles.OrderAcceptedWrapper}>
          <OrderAcceptedCard order={state} />
        </View>

        <View style={styles.ImageQRcodeWrapper}>
          <Image
            style={styles.ImageQRcode}
            source={require("./../assets/QRcode.png")}
          />
        </View>
        <AppButton
          testID="open-facture-test-id"
          title="Voir Facture"
          style={styles.FactureButton}
          onPress={() => setModalHidden(true)}
          fontSize={20}
          fontWeigth={700}
        />
        <Pressable onPress={cancelOrder}>
          <AppText
            color={themeColors.cancelOrderText}
            fontSize={14}
            fontWeight={400}
            style={styles.CancelOrderText}
          >
            Annuler la commande
          </AppText>
        </Pressable>
      </View>

      <View testID="modal-test-id">
        <Modal
          visible={modalhidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <View
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <Facture order={state} setModalHidden={setModalHidden} />
          </View>
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  OrderAcceptedWrapper: { height: "40%", width: "100%" },
  OrderAcceptedTitleWrapper: {
    display: "flex",
    flexDirection: "row",
    marginLeft: "7%",
    marginTop: 10,
  },
  OrderAcceptedCircle: {
    height: 24,
    width: 24,
    backgroundColor: themeColors.OrderGreenCircle,
    borderRadius: 12,
    margin: 5,
  },
  OrderAcceptedText: { fontSize: 22, fontWeight: "700" },
  OrderAcceptedAddress: {
    height: "30%",
    width: "100%",
    justifyContent: "center",
    paddingLeft: 30,
  },
  OrderAcceptedAddressContent: {
    fontSize: 16,
    fontWeight: "700",
    width: 142,
    height: 24,
  },
  OrderAcceptedAddressDesc: {
    fontSize: 16,
    fontWeight: "400",
    width: 333,
    height: 24,
  },
  OrderAcceptedButtonTrack: {
    height: "30%",
    width: "90%",
    backgroundColor: "#F6FFF7",
    alignSelf: "center",
    marginTop: 40,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 40,
  },
  TrackOrderText: { fontSize: 20, fontWeight: "700" },
  TrackOrderImageWrapper: { height: 60, width: 60 },
  TrackOrderImage: { height: "100%", width: "100%", resizeMode: "contain" },
  ImageQRcodeWrapper: { height: "30%", width: "100%" },
  ImageQRcode: { height: "100%", width: "100%", resizeMode: "contain" },
  FactureButton: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    backgroundColor: themeColors.yellowGold,
    borderColor: themeColors.yellowGold,
    marginTop: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  FactureText: { fontWeight: "700", fontSize: 20 },
  CancelOrderText: {
    fontSize: 14,
    fontWeight: "500",
    color: themeColors.primaryRedColor,
    alignSelf: "center",
  },
});
