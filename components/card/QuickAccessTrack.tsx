import React, { useEffect, useMemo, useState } from "react";
import { View, StyleSheet, Modal } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { doSetStatusTrack } from "../../utils";

import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { getOrderHistoryById } from "../../services/Order.service";
import socket from "../../utils/socket/socket";
import AnimatedLottieView from "lottie-react-native";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import ModalInvoiceFullScreen from "../modals/ModalInvoiceFullScreen";
import QuickAccessTrackDelivery from "./QuickAccessTrackDelivery";
import QuickAccessTrackPickup from "./QuickAccessTrackPickup";
import { themeColors } from "../../utils/Theme/Colors";
interface CStatus {
  date: string;
  status: string;
}
const QuickAccessTrack = ({
  order,
  setDisplayIncommingOrder,
  doGetIncommingOrders,
}: any) => {
  const [showModalInvoice, setShowModalInvoice] = useState(false);
  const { setNetworkError } = React.useContext(AppContext) as AppContextType;

  const [loading, setLoading] = useState(true);

  const [LastStatus, setLastStatus] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [cancelled, setCancelled] = useState<CStatus>({
    date: "",
    status: "",
  });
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

  const doGetOrderHistoryById = async () => {
    setLoading(true);

    const token = await getFromSecureStorage("token");
    getOrderHistoryById(order?.id, token)
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setLoading(false);
          return;
        }
        if (response.success) {
          setLoading(false);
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
        console.log("error ---------", error);
      });
  };
  const isFocused = useIsFocused();

  useEffect(() => {
    doGetOrderHistoryById();

    if (isFocused) {
      socket.on("OrderStatusHistoryUpdate", (data) => {
        if (data.orderId == order?.id) {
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
  }, [isFocused]);
  const orderr = { order: { Order: order, Orderline: order.orderLine[0] } };

  const renderedJSX = useMemo(() => {
    return (
      <View style={styles.container}>
        {loading ? (
          <View
            style={[
              Boolean(delivered)
                ? { backgroundColor: themeColors.secondaryColor }
                : { backgroundColor: themeColors.secondaryColor },

              styles.greyedOutContainer,
            ]}
          >
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={styles.animation}
              speed={3}
            />
          </View>
        ) : order?.OrderType == "delivery" ? (
          <QuickAccessTrackDelivery
            LastStatus={LastStatus}
            assigned={assigned}
            notAssigned={notAssigned}
            confirmedStatus={confirmedStatus}
            readyStatus={readyStatus}
            pickedUp={pickedUp}
            delivered={delivered}
            orderr={order}
            doGetIncommingOrders={doGetIncommingOrders}
            setDisplayIncommingOrder={setDisplayIncommingOrder}
            setShowModalInvoice={setShowModalInvoice}
          />
        ) : (
          <QuickAccessTrackPickup
            taken={taken}
            LastStatus={LastStatus}
            notAssigned={notAssigned}
            confirmedStatus={confirmedStatus}
            readyStatus={readyStatus}
            orderr={order}
            doGetIncommingOrders={doGetIncommingOrders}
            setDisplayIncommingOrder={setDisplayIncommingOrder}
            setShowModalInvoice={setShowModalInvoice}
          />
        )}

        <View testID="Pizza-order-screen-modal-switch-test-id">
          <Modal
            visible={showModalInvoice}
            transparent={true}
            animationType="fade"
            testID="ModalPicker"
          >
            <ModalInvoiceFullScreen
              order={orderr}
              setModalHidden={setShowModalInvoice}
            />
          </Modal>
        </View>
      </View>
    );
  }, [
    LastStatus,
    delivered,
    assigned,
    pickedUp,
    readyStatus,
    confirmedStatus,
    notAssigned,
    showModalInvoice,
  ]);

  return renderedJSX;
};

const styles = StyleSheet.create({
  greyedOutContainer: {
    backgroundColor: "#C0C0C0",
    opacity: 0.5,
    borderRadius: 8,
    padding: 16,
    height: "70%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    height: "100%",
    marginHorizontal: 10,
  },
  animation: {
    alignSelf: "center",
    width: "15%",
    justifyContent: "center",
    height : "40%"
  },
});

export default QuickAccessTrack;
