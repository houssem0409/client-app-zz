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
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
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
  
  const [notAssigned, setNotAssignedStatus] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [assigned, setAssignedStatus] = useState<CStatus>({
    date: "",
    status: "",
  });


  const [confirmedStatus, setConfirmedStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  const [readyStatus, setRedayStatus] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [pickedUp, setPickedUp] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [delivered, setDelivered] = useState<CStatus>({
    date: "",
    status: "",
  });


  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );
  const store = useStore() as Store;
  const [statusArray, setStatusArray] = useState([]);

  const doGetOrderHistoryById = async () => {
    const token = await getFromSecureStorage("token");
    getOrderHistoryById(state.Order.id, token).then((response) => {
      if (response.success) {
        console.log("response )=====>",response);
        
        setStatusArray(response.content.order.status);
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) ==  toUpper(OrderStatus.NOTASSIGNED)
          ) != "undefined"
        ) {
          setNotAssignedStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==  toUpper(OrderStatus.NOTASSIGNED)
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.ASSIGNED)
          ) != "undefined"
        ) {
          setAssignedStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.ASSIGNED)
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
          ) != "undefined"
        ) {
          setConfirmedStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.CONFIRMED)
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.READY)
          ) != "undefined"
        ) {
          setRedayStatus(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.READY)
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.PICKED)
          ) != "undefined"
        ) {
          setPickedUp(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.PICKED)
            )
          );
        }
        if (
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
          ) != "undefined"
        ) {
          setDelivered(
            response.content.order.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.DELIVERED)
            )
          );
        }
      }
    });
  };

  useEffect(() => {
    doGetOrderHistoryById();
    socket.on("OrderStatusHistoryUpdate", (data) => {
      if (data.orderId == state.Order.id) {
        console.log(data?.status);

        setStatusArray(data?.status);

        if (
          data?.status.find(
            (status) => toUpper(status?.status) == toUpper(OrderStatus.NOTASSIGNED)
          ) != "undefined"
        ) {
          setNotAssignedStatus(
            data?.status.find(
              (status) => toUpper(status.status) == toUpper(OrderStatus.NOTASSIGNED)
            )
          );
        }
        if (
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.ASSIGNED)
          ) != "undefined"
        ) {
          setAssignedStatus(
            data?.status.find(
              (status) => toUpper(status.status) == toUpper(OrderStatus.ASSIGNED)
            )
          );
        }
        if (
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
          ) != "undefined"
        ) {
          setConfirmedStatus(
            data?.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.CONFIRMED)
            )
          );
        }
        if (
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.READY)
          ) != "undefined"
        ) {
          setRedayStatus(
            data?.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.READY)
            )
          );
        }
        if (
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.PICKED)
          ) != "undefined"
        ) {
          setPickedUp(
            data?.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.PICKED)
            )
          );
        }
        if (
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
          ) != "undefined"
        ) {
          setDelivered(
            data?.status.find(
              (status) => toUpper(status.status) ==toUpper(OrderStatus.DELIVERED)
            )
          );
        }
      }
    });
  }, []);

  // console.log("delivery status ===>" , deliveryStatus);
  // console.log("delivery status  ddddd ===>" , pickUpStatus);
  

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
            {notAssigned != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {notAssigned?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {notAssigned?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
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
            {assigned != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {assigned?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {assigned?.date.split("T")[1].substring(0, 5)}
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
            {confirmedStatus != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {confirmedStatus?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {confirmedStatus?.date.split("T")[1].substring(0, 5)}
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
            {readyStatus != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {readyStatus?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {readyStatus?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Ready
            </AppText>
          </View>
        </View>
        <View testID="status5" style={styles.OrderStatusLine}>
        <View style={styles.OrderStatusTimeCircleWrapper}>
            {pickedUp != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {pickedUp?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {pickedUp?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Picked
            </AppText>
          </View>
        </View>
        <View testID="status5" style={styles.OrderStatusLine}>
        <View style={styles.OrderStatusTimeCircleWrapper}>
            {delivered != undefined ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
            {delivered?.status != "" ? (
              <Text style={styles.OrderStatusActiveTimeText}>
                {delivered?.date.split("T")[1].substring(0, 5)}
              </Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            )}
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Delivered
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
