import { take, toUpper } from "lodash";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, Image } from "react-native";
import { useSelector } from "react-redux";
import { getOrderHistoryById } from "../../services/Order.service";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import moment from "moment";
import DashedLine from "react-native-dashed-line";
import SVGImgPlaced from "./../../assets/PlacedImage.svg";
import SVGImgAccepted from "./../../assets/AcceptedImage.svg";
import SVGImgConfirmed from "./../../assets/ConfirmedImage.svg";
import SVGImgReady from "./../../assets/ReadyImage.svg";
import SVGImgPicked from "./../../assets/PickedImage.svg";
import SVGImgDelivered from "./../../assets/DeliveredImage.svg";

import { useIsFocused } from "@react-navigation/native";
import {
  doSetStatusTrack,
  verifyAssignedStatus,
  verifyConfirmedStatus,
  verifyPickedStatus,
  verifyReadyStatus,
} from "../../utils";
import AnimatedLottieView from "lottie-react-native";
import RejectedOrCancelledOrder from "./RejectedOrCancelledOrder";
import DeliveredOrder from "./DeliveredOrder";
import PickUpOrder from "./PickUpOrder";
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

          console.log("network error");
          return;
        }
        if (!response.success) {
          setLoading(false);
          setLoad(false);

          console.log(response.error);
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
        console.log(error);
      });
  };
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      doGetOrderHistoryById();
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
    } else {
      return;
    }
  }, []);

  return (
    <>
      {loading ? (
        <AnimatedLottieView
          source={require("./../../assets/lottie-animations/EmptyListHistoryAnimated.json")}
          autoPlay
          loop
          style={styles.animationStyle}
        />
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
    alignSelf: "center",
    width: "100%",
    height: "80%",
    justifyContent: "center",
  },
});

export default OrderStatusWrapperCard;
