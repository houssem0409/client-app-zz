import { NavigationContext, useIsFocused } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image, Modal, Pressable } from "react-native";
import { useSelector } from "react-redux";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import OrderAcceptedCard from "../components/card/OrderAcceptedCard";
import QRCode from "react-native-qrcode-svg";

import Facture from "../components/Facture";
import HomeHeader from "../components/headers/HomeHeader";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { themeColors } from "../utils/Theme/Colors";

import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import {
  cancelOrderRefund,
  cancelOrderStatus,
  getOrderHistoryById,
} from "../services/Order.service";
import PanierHeader from "../components/headers/PanierHeader";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import socket from "../utils/socket/socket";
import { toUpper } from "lodash";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import TrackHeader from "../components/headers/TrackHeader";
import ModalCancelOrder from "../components/modals/ModalCancelOrder";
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

  const {
    sellingType,
    networkError,
    setNetworkError,
    setScreenRedirection,
    screenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product
  );
  const [showModalCancelOrder, setShowModalCancelOrder] = useState(false);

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
  const [LastStatus, setLastStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  // const cancelOrder = async (): Promise<void> => {
  //   const token = await getFromSecureStorage("token");

  //   cancelOrderRefund(token, state?.order?.Order?.id)
  //     .then((response) => {
  //       if (!response?.success && response.status == 500) {
  //         setScreenRedirection("OrderAccepted")
  //         setNetworkError(true);

  //         return;
  //       }
  //       if (!response?.success) {
  //         setErrorCancel(true);
  //         setErrorMessage("error while canceling order");
  //         return;
  //       }
  //       if (response.success) {
  //         setSuccess(true);
  //         setSuccessMessage(response.message);
  //       }
  //     })
  //     .catch((error) => {
  //       console.log("error catch cancelling", error);
  //     });
  // };

  const cancelOrder = () => {
    setShowModalCancelOrder(true)
  };
  const [cancelled, setCancelled] = useState<CStatus>({
    date: "",
    status: "",
  });

  const stateOrder = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );

  const doGetOrderHistoryById = async () => {
    const token = await getFromSecureStorage("token");
    getOrderHistoryById(state?.order?.Order?.id, token).then((response) => {
      if (response.success) {
        if (response.content.order.status.length > 0) {
          setLastStatus(response.content.order.status.slice(-1)[0]);
        }
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setCancelled(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setNotAssignedStatus(
            response.content.order.status
              .filter(
                (obj) =>
                  toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setAssignedStatus(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) == toUpper(OrderStatus.CONFIRMED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setConfirmedStatus(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) === toUpper(OrderStatus.CONFIRMED)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.READY))
            .slice(-1)[0] != "undefined"
        ) {
          setRedayStatus(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) == toUpper(OrderStatus.READY)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter((obj) => toUpper(obj.status) == toUpper(OrderStatus.PICKED))
            .slice(-1)[0] != "undefined"
        ) {
          setPickedUp(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) == toUpper(OrderStatus.PICKED)
              )
              .slice(-1)[0]
          );
        }
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) == toUpper(OrderStatus.DELIVERED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setDelivered(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) == toUpper(OrderStatus.DELIVERED)
              )
              .slice(-1)[0]
          );
        }
      }
    });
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
          if (
            data?.status
              .filter(
                (obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setCancelled(
              data?.status
                .filter(
                  (obj) => toUpper(obj.status) === toUpper(OrderStatus.CANCELED)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status
              .filter(
                (obj) =>
                  toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setNotAssignedStatus(
              data?.status
                .filter(
                  (obj) =>
                    toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status
              .filter(
                (obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setAssignedStatus(
              data?.status
                .filter(
                  (obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status.filter(
              (status) =>
                toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
            ) != "undefined"
          ) {
            setConfirmedStatus(
              data?.status
                .filter(
                  (status) =>
                    toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status.filter(
              (status) => toUpper(status.status) == toUpper(OrderStatus.READY)
            ) != "undefined"
          ) {
            setRedayStatus(
              data?.status
                .filter(
                  (status) =>
                    toUpper(status.status) == toUpper(OrderStatus.READY)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status
              .filter(
                (status) =>
                  toUpper(status.status) == toUpper(OrderStatus.PICKED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setPickedUp(
              data?.status
                .filter(
                  (status) =>
                    toUpper(status.status) == toUpper(OrderStatus.PICKED)
                )
                .slice(-1)[0]
            );
          }
          if (
            data?.status
              .filter(
                (status) =>
                  toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setDelivered(
              data?.status
                .filter(
                  (status) =>
                    toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
                )
                .slice(-1)[0]
            );
          }
        }
      });
    } else {
      return;
    }
  }, []);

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
          <TrackHeader
            title={`N° ${stateOrder.Order.orderNumber}`}
            fromWhere={route.params.fromWhere}
          />
        </View>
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
        {LastStatus?.status.toUpperCase() !=
          OrderStatus.CONFIRMED.toUpperCase() &&
        LastStatus?.status.toUpperCase() != OrderStatus.READY.toUpperCase() &&
        LastStatus?.status.toUpperCase() != OrderStatus.PICKED.toUpperCase() &&
        LastStatus?.status.toUpperCase() !=
          OrderStatus.DELIVERED.toUpperCase() &&
        LastStatus?.status.toUpperCase() !=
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
    backgroundColor: "#E1F2EE",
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
});
