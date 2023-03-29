import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import OrderStatusWrapperCard from "../components/card/OrderStatusWrapperCard";
import ContactWrapperCard from "../components/card/ContactWrapperCard";
import HomeHeader from "../components/headers/HomeHeader";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { cancelOrderStatus } from "../services/User.service";
import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
export const OrderTrackingScreen = () => {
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
        setSuccessMessage("la commande est annulée");
      })
      .catch((error) => {
        console.log("error catch cancelling", error);
      });
  };
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      {success ? (
        <ModalNotification
          title="success"
          message={successMessage}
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
      <View testID="order-tracking-container-test-id" style={styles.container}>
        <View testID="header-test-id" style={styles.header}>
          <HomeHeader showTotal={false} />
        </View>
        <View testID="order-status-test-id" style={styles.OrderStatusWrapper}>
          <OrderStatusWrapperCard />
        </View>

        <View
          testID="contact-wrapped-card-test-id"
          style={styles.ContactWrapper}
        >
          <ContactWrapperCard />
        </View>
        <View
          testID="btn-cancel-wrapper-test-id"
          style={styles.CancelOrderWrapper}
        >
          <AppButton
            onPress={cancelOrder}
            style={styles.CancelOrderBtn}
            title="Annuler l'ordre"
            fontSize={18}
            fontWeigth={700}
            textColor={themeColors.cancelOrder}
          />
        </View>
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
  OrderStatusWrapper: { height: "50%", width: "100%" },
  OrderTrackingView: {
    display: "flex",
    flexDirection: "row",
    marginLeft: "10%",
    marginTop: 10,
  },
  OrderTrackingText: { fontSize: 22, fontWeight: "700" },
  OrderStatusView: {
    height: "100%",
    width: "100%",
    paddingLeft: 10,
    marginTop: 30,
  },
  OrderStatusLine: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    marginTop: 10,
  },
  OrderStatusTimeCircleWrapper: {
    display: "flex",
    flexDirection: "row",
    width: "30%",
    justifyContent: "space-evenly",
  },
  OrderStatusCircleActive: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
    backgroundColor: themeColors.checkTracking,
  },
  OrderStatusActiveTimeText: { fontSize: 16, fontWeight: "700", width: "50%" },
  OrderStatusActiveDescription: { fontSize: 16, fontWeight: "700" },
  OrderStatusInactiveCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  CancelOrderWrapper: { height: "15%", width: "100%" },
  CancelOrderBtn: {
    height: 55,
    width: "90%",
    justifyContent: "center",
    alignSelf: "center",
    backgroundColor: themeColors.grayCancelBgBtn,
    borderRadius: 6,
    alignItems: "center",
  },
  CancelOrderText: {
    color: "white",
    alignSelf: "center",
    fontSize: 18,
  },
  ContactWrapper: {
    height: "25%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 6,
    justifyContent: "flex-start",
    alignItems: "center",
    display: "flex",
  },
  ContactDeliveryBtn: {
    height: "30%",
    width: "90%",
    backgroundColor: themeColors.secondaryColor,
    alignSelf: "center",
    borderRadius: 6,
    margin: 10,
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 10,
  },
  ContactText: { fontSize: 20, fontWeight: "700" },
  IconsWrapper: {
    height: "100%",
    width: "30%",
    justifyContent: "space-evenly",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
});
