import { NavigationContext } from "@react-navigation/native";
import { toUpper } from "lodash";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import {
  getOrderById,
  getOrderHistoryById,
} from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

interface CStatus {
  date: string;
  status: string;
}

const OrderStatusWrapperCard = () => {
  const navigation: any = React.useContext(NavigationContext);

  const [deliveryStatus, setDeliveryStatus] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [pickUpStatus, setPickUpStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  const [beingPrepared, setBeingPrepared] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [pickedUp, setPickedUp] = useState<CStatus>({
    date: "",
    status: "",
  });

  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );
  const store = useStore() as Store;
  const [statusArray, setStatusArray] = useState([]);

  const doGetOrderHistoryById = async () => {
    const token = await getFromSecureStorage('token')
    getOrderHistoryById(state.Order.id , token).then((response) => {
      if (response.success) {
        setStatusArray(response.content.order.status);
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == "DELIVERED"
          ) != "undefined"
        ) {
          setDeliveryStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) == "DELIVERED"
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == "PICKUP"
          ) != "undefined"
        ) {
          setPickUpStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) == "PICKUP"
            )
          );
        }
      }
    });
  };

  useEffect(() => {
    doGetOrderHistoryById();
    socket.on("OrderStatusHistoryUpdate", (data) => {
      console.log("data", data);
      if (data.orderId == state.Order.id) {
        setStatusArray(data?.status);

        if (
          data?.status.find(
            (status) => toUpper(status.status) == "DELIVERED"
          ) != "undefined"
        ) {
          setDeliveryStatus(
            data?.status.find((status) => toUpper(status.status) == "DELIVERED")
          );
        }
        if (
          data?.status.find((status) => toUpper(status.status) == "PICKUP") !=
          "undefined"
        ) {
          setPickUpStatus(
            data?.status.find((status) => toUpper(status.status) == "PICKUP")
          );
        }
      }
    });
  }, [setDeliveryStatus, setPickUpStatus]);
  console.log(statusArray);
  console.log("pick ===>", pickUpStatus);
  console.log("delivery  ===>", deliveryStatus);

  return (
    <View>
      <View testID="orderTrackingTitle" style={styles.OrderTrackingView}>
        <AppText
          fontSize={22}
          fontWeight={700}
          style={styles.OrderTrackingText}
        >
          Order Tracking
        </AppText>
      </View>
      <View style={styles.OrderStatusView}>
        <View testID="status1" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusCircleActive}></View>

            <Text style={styles.OrderStatusActiveTimeText}>
              {state?.Order?.createdAt.split("T")[1].substring(0, 5)}
            </Text>
          </View>
          <View>
            <AppText
              fontSize={16}
              fontWeight={700}
              style={styles.OrderStatusActiveDescription}
            >
              Order Placed
            </AppText>
          </View>
        </View>
        <View testID="status2" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            {deliveryStatus != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {deliveryStatus?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {deliveryStatus?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
          </View>
          <AppText fontSize={16} fontWeight={400}>
            Order is Accepted
          </AppText>
        </View>
        <View testID="status3" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            {pickUpStatus != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {pickUpStatus?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {pickUpStatus?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Order is being prepared
            </AppText>
          </View>
        </View>
        <View testID="status4" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusInactiveCircle}></View>
            <Text style={styles.OrderStatusActiveTimeText}></Text>
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Ready to delivery
            </AppText>
          </View>
        </View>
        <View testID="status5" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusInactiveCircle}></View>
            <Text style={styles.OrderStatusActiveTimeText}></Text>
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Picked up by the delivery agent
            </AppText>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
});

export default OrderStatusWrapperCard;
