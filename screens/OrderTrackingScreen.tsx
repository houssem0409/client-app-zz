import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import OrderStatusWrapperCard from "../components/card/OrderStatusWrapperCard";
import ContactWrapperCard from "../components/card/ContactWrapperCard";
import HomeHeader from "../components/headers/HomeHeader";
import socket from "../utils/socket/socket";
import { getOrderById } from "../services/Order.service";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
export const OrderTrackingScreen = () => {
  const navigation: any = React.useContext(NavigationContext);
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  const [orderStatus, setOrderStatus] = useState<string>("notAssigned");
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );
  const store = useStore() as Store;


  const doGetOrderById = () => {
    getOrderById(state.Order.id).then((response) => {
      if(response.success){
        
        const order = { Order : response.content.order , orderLine : response.content.orderLine }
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
      }
    })
  }

  useEffect(() => {
    doGetOrderById()
    socket.on("OrderStatusHistoryUpdate", (data) => {
      console.log("data",data);
      
      // if (data.id == state.Order.id) {
      //   console.log(data);
        
      //   const order = { Order :  data , orderLine : state?.orderLine }
      //   try {
      //     store.dispatch({
      //       type: "invoiceSlice/setInvoice",
      //       payload: { order },
      //     });
      //   } catch (error) {
      //     console.log(
      //       "errorrrr ------------------------------------",
      //       error
      //     );
      //   }
      // }
    });
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View testID="order-tracking-container-test-id" style={styles.container}>
        <View testID="header-test-id" style={styles.header}>
          <HomeHeader showTotal={false} />
        </View>
        <View testID="order-status-test-id" style={styles.OrderStatusWrapper}>
          <OrderStatusWrapperCard orderStatus={orderStatus}/>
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
