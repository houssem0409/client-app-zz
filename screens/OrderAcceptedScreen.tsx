import { NavigationContext, useIsFocused } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View, Modal, Pressable } from "react-native";
import { useSelector } from "react-redux";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import OrderAcceptedCard from "../components/card/OrderAcceptedCard";
import QRCode from "react-native-qrcode-svg";

import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { themeColors } from "../utils/Theme/Colors";

import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import { getOrderHistoryById } from "../services/Order.service";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import socket from "../utils/socket/socket";
import TrackHeader from "../components/headers/TrackHeader";
import ModalCancelOrder from "../components/modals/ModalCancelOrder";
import ModalInvoice from "../components/modals/ModalInvoice";
import AnimatedLottieView from "lottie-react-native";
import { AppContext } from "../utils/Theme/ThemeContext";
import useAppStateListener from "../utils/useAppStateListener";
interface CStatus {
  date: string;
  status: string;
}

export const OrderAcceptedScreen = ({ route }): React.ReactElement => {
  const [modalhidden, setModalHidden] = useState(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorCancel, setErrorCancel] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product
  );
  const [showModalCancelOrder, setShowModalCancelOrder] = useState(false);
  const {
    setNetworkError,
    setOrderIdToReview,
    orderIdToReview,
    setDisplayReview,
  } = useContext(AppContext);
  const [LastStatus, setLastStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  const cancelOrder = () => {
    setShowModalCancelOrder(true);
  };

  const stateOrder = useSelector(
    (state: Storage) => state?.entities?.invoiceSlice?.product?.order
  );
  const navigation: any = React.useContext(NavigationContext);


  const doGetOrderHistoryById = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    setLoading(true);
    const token = await getFromSecureStorage("token");

    try {
      const response = await getOrderHistoryById(
        state?.order?.Order?.id,
        token
      );

      if (response.status === 500) {
        setLoading(false);
        setNetworkError(true);
        return;
      }

      if (!response.success) {
        setLoading(false);
        console.log(response.error);
        return;
      }

      if (response.success) {
        setLoading(false);

        if (response.content.order.status.length > 0) {
          const lastStatus = response.content.order.status.slice(-1)[0];

          // Check conditions for phoneNumber, isAsked, and last status
          if (
            response.content.phoneNumber === phoneNumber &&
            response.content.isAsked === false &&
            (lastStatus.status === OrderStatus.DELIVERED ||
              lastStatus.status === OrderStatus.TAKEN)
          ) {
            setOrderIdToReview(response.content?.order?.orderId);
            setDisplayReview(true);
          }

          // Set the last status
          setLastStatus(lastStatus);
        }
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching order history:", error);
    }
  };

  const order = {
    order: {
      Order: Boolean(state?.order?.Order) ? state?.order?.Order : state?.Order,
      Orderline: Boolean(state?.order?.OrderLine)
        ? state?.order?.OrderLine
        : state?.order?.Orderline,
    },
  };

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      doGetOrderHistoryById();
      socket.on("OrderStatusHistoryUpdate", (data) => {
        if (data.orderId == state?.order?.Order?.id) {
          if (data.status.length > 0) {
            setLastStatus(data.status.slice(-1)[0]);
          }
        }
      });
    } else {
      return;
    }
  }, [isFocused, socket]);
  // const { setIsBackground, isBackground } = useContext(AppContext);


  return (
    <View
      testID="OrderAccepted-container-test-id"
      style={styles.hightContainer}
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
          <TrackHeader
            title={`N° ${stateOrder?.Order?.orderNumber}`}
            fromWhere={route.params.fromWhere}
          />
        </View>
        {loading ? (
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/EmptyListHistoryAnimated.json")}
            autoPlay
            loop
            style={styles.animationStyle}
          />
        ) : (
          <>
            <View style={styles.OrderAcceptedWrapper}>
              <OrderAcceptedCard order={state} LastStatus={LastStatus} />
            </View>

            <View style={styles.ImageQRcodeWrapper}>
              <QRCode
                value={`${state?.order?.Order?.id}`}
                size={WINDOW_HEIGHT * 0.22}
                color="black"
                ecl="L"
                backgroundColor={themeColors.whiteColor}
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
            {LastStatus?.status?.toUpperCase() !=
              OrderStatus.CONFIRMED?.toUpperCase() &&
            LastStatus?.status?.toUpperCase() !=
              OrderStatus.READY.toUpperCase() &&
            LastStatus?.status?.toUpperCase() !=
              OrderStatus.PICKED.toUpperCase() &&
            LastStatus?.status?.toUpperCase() !=
              OrderStatus.DELIVERED.toUpperCase() &&
            LastStatus?.status?.toUpperCase() !=
              OrderStatus.TAKEN.toUpperCase() &&
            LastStatus?.status?.toUpperCase() !=
              OrderStatus.CANCELED.toUpperCase() ? (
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
            ) : (
              <></>
            )}
          </>
        )}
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
            <ModalInvoice order={order} setModalHidden={setModalHidden} />
          </View>
        </Modal>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={showModalCancelOrder}
          transparent={true}
          animationType="fade"
        >
          <ModalCancelOrder
            setModalSwitch={setShowModalCancelOrder}
            setSuccess={setSuccess}
            setSuccessMessage={setSuccessMessage}
            setErrorCancel={setErrorCancel}
            setErrorMessage={setErrorMessage}
            setLastStatus={setLastStatus}
          />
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
    height: "10%",
  },
  head: {
    height: "9%",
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
  ImageQRcodeWrapper: {
    height: "25%",
    width: "100%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  ImageQRcode: { height: "100%", width: "100%", resizeMode: "contain" },
  FactureButton: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    borderRadius: 6,
    backgroundColor: themeColors.quaternary,
    marginTop: 35,
    marginBottom: 5,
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
  animationStyle: {
    alignSelf: "center",
    width: "80%",
    justifyContent: "center",
    marginTop: "20%",
    height: "40%",
  },
  hightContainer: {
    flex: 1,
    backgroundColor: "white",
  },
});
