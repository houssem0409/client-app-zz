import { toUpper } from "lodash";
import React, { useContext, useEffect, useRef, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getOrderHistoryById } from "../../services/Order.service";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";

import { useIsFocused } from "@react-navigation/native";
import { doSetStatusTrack } from "../../utils";
import AnimatedLottieView from "lottie-react-native";
import RejectedOrCancelledOrder from "./RejectedOrCancelledOrder";
import DeliveredOrder from "./DeliveredOrder";
import PickUpOrder from "./PickUpOrder";
import { AppContext } from "../../utils/Theme/ThemeContext";
interface CStatus {
  date: string;
  status: string;
}

const OrderStatusWrapperCard = ({
  setCancelled,
  LastStatus,
  setLastStatus,
  setLoad,
}) => {
  const { networkError, setNetworkError } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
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

  const [rejected, setRejected] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [taken, setTaken] = useState<CStatus>({
    date: "",
    status: "",
  });

  const state = useSelector(
    (state: Storage) => state?.entities?.invoiceSlice?.product?.order
  );

  const doGetOrderHistoryById = async () => {
    setLoading(true);
    setLoad(true);
    const token = await getFromSecureStorage("token");
    getOrderHistoryById(state.Order.id, token)
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setLoad(false);
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setLoading(false);
          setLoad(false);

          return;
        }
        if (response.success) {
          setLoading(false);
          setLoad(false);

          doSetStatusTrack(
            response.content.order.status,
            setLastStatus,
            setCancelled,
            setAssignedStatus,
            setConfirmedStatus,
            setPickedUp,
            setRedayStatus,
            setNotAssignedStatus,
            setDelivered,
            setRejected,
            setTaken
          );
        }
      })
      .catch((error) => {
        console.log("error --------", error);
      });
  };
  const isFocused = useIsFocused();
  const isListenerAttached = useRef(false);
  useEffect(() => {
    if (isFocused) {
      doGetOrderHistoryById();
      
      if (!isListenerAttached.current) {
        socket.on("OrderStatusHistoryUpdate", (data) => {
          if (data.orderId == state.Order.id) {
            doSetStatusTrack(
              data.status,
              setLastStatus,
              setCancelled,
              setAssignedStatus,
              setConfirmedStatus,
              setPickedUp,
              setRedayStatus,
              setNotAssignedStatus,
              setDelivered,
              setRejected,
              setTaken
            );
          }
        });
        isListenerAttached.current = true; // Mark as attached
      }
    }
  
    return () => {
      socket.off("OrderStatusHistoryUpdate"); // Cleanup listener on unmount
      isListenerAttached.current = false;
    };
  }, [isFocused, state.Order.id]); // Depend on isFocused and order ID
  
  return (
    <>
      {loading ? (
        <View
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
            height: "90%",
            width: "90%",
          }}
        >
          <AnimatedLottieView
            source={require("./../../assets/lottie-animations/EmptyListHistoryAnimated.json")}
            autoPlay
            loop
            style={styles.animationStyle}
          />
        </View>
      ) : (
        <View>
          {toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) ||
          toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
            <RejectedOrCancelledOrder LastStatus={LastStatus} />
          ) : state?.Order?.OrderType == "delivery" ? (
            <DeliveredOrder
              confirmedStatus={confirmedStatus}
              assigned={assigned}
              pickedUp={pickedUp}
              notAssigned={notAssigned}
              delivered={delivered}
              LastStatus={LastStatus}
              readyStatus={readyStatus}
            />
          ) : (
            <PickUpOrder
              confirmedStatus={confirmedStatus}
              LastStatus={LastStatus}
              readyStatus={readyStatus}
              taken={taken}
              notAssigned={notAssigned}
            />
          )}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  animationStyle: {
    height: "40%",
    width : "40%"
    
  },
});

export default OrderStatusWrapperCard;
