import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { themeColors } from "../utils/Theme/Colors";
import OrderStatusWrapperCard from "../components/card/OrderStatusWrapperCard";
import ContactWrapperCard from "../components/card/ContactWrapperCard";
import IconCall from "react-native-vector-icons/Ionicons";
import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";

import AppText from "../components/Buttons/AppText";
import TrackHeader from "../components/headers/TrackHeader";
import ModalCancelOrder from "../components/modals/ModalCancelOrder";
interface CStatus {
  date: string;
  status: string;
}
export const OrderTrackingScreen = (): React.ReactElement => {
  const [selectedCall, setSelectedCall] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorCancel, setErrorCancel] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showModalCancelOrder, setShowModalCancelOrder] = useState(false);

  const [cancelled, setCancelled] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [LastStatus, setLastStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  const cancelOrder = async () => {
    setShowModalCancelOrder(true);
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={() => setSelectedCall(false)}>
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
        <View
          testID="order-tracking-container-test-id"
          style={styles.container}
        >
          <View testID="header-test-id" style={styles.header}>
            <TrackHeader title="Suivi de commande" />
          </View>
          <View testID="order-status-test-id" style={styles.OrderStatusWrapper}>
            <OrderStatusWrapperCard
              setCancelled={setCancelled}
              LastStatus={LastStatus}
              setLastStatus={setLastStatus}
            />
          </View>

          <View
            testID="contact-wrapped-card-test-id"
            style={styles.ContactWrapper}
          >
            {/* <ContactWrapperCard /> */}
            <View
              style={{
                height: "100%",
                width: "60%",
                justifyContent: "center",
                alignItems: "flex-start",
              }}
            >
              {LastStatus?.status.toUpperCase() !=
                OrderStatus.CONFIRMED.toUpperCase() &&
              LastStatus?.status.toUpperCase() !=
                OrderStatus.READY.toUpperCase() &&
              LastStatus?.status.toUpperCase() !=
                OrderStatus.PICKED.toUpperCase() &&
              LastStatus?.status.toUpperCase() !=
                OrderStatus.DELIVERED.toUpperCase() &&
              LastStatus?.status.toUpperCase() !=
                OrderStatus.CANCELED.toUpperCase() ? (
                <Pressable
                  onPress={cancelOrder}
                  disabled={Boolean(cancelled) ? true : false}
                  testID="btn-cancel-wrapper-test-id"
                  style={styles.CancelOrderWrapper}
                >
                  <AppText
                    fontSize={14}
                    fontWeight={500}
                    color="#FF8686"
                    style={{ textAlign: "center" }}
                  >
                    Annuler la commande
                  </AppText>
                </Pressable>
              ) : (
                <></>
              )}
            </View>
          </View>
          {/* <View
            style={{
              width: "30%",
              alignItems: "center",
              justifyContent: "center",
              position: "absolute",
              zIndex: 2,
              right: 0,
              bottom: "5%",
            }}
          >
            {selectedCall ? (
              <View
                style={{
                  height: 60,
                  width: 120,
                  shadowColor: "#159B7B",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.44,
                  shadowRadius: 4,
                  elevation: 4,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#159B7B",
                  borderRadius: 500,
                  borderStyle: "solid",
                  right: 20,
                  marginVertical: 10,
                }}
              >
                <AppText color="#fff">Livreur</AppText>
              </View>
            ) : (
              <></>
            )}
            {selectedCall ? (
              <View
                style={{
                  height: 60,
                  width: 120,
                  shadowColor: "#159B7B",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.44,
                  shadowRadius: 4,
                  elevation: 4,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#159B7B",
                  borderRadius: 500,
                  borderStyle: "solid",
                  right: 20,
                  marginVertical: 10,
                }}
              >
                <AppText color="#fff">Support</AppText>
              </View>
            ) : (
              <></>
            )}
            <Pressable
              style={[
                selectedCall
                  ? {
                      backgroundColor: "#fff",
                      shadowColor: "#159B7B",
                    }
                  : {
                      backgroundColor: "#159B7B",
                      shadowColor: "#159B7B",
                    },
                {
                  height: 60,
                  width: 60,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.44,
                  shadowRadius: 4,
                  elevation: 4,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 500,
                  borderStyle: "solid",
                },
              ]}
              onPress={() => setSelectedCall(!selectedCall)}
            >
              <IconCall
                name="call"
                size={30}
                color={selectedCall ? "#159B7B" : "#fff"}
              />
            </Pressable>
          </View> */}
          <ContactWrapperCard selectedCall={selectedCall} setSelectedCall={setSelectedCall}/>
        </View>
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
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    // height: "100%",
    width: "100%",
  },
  header: {
    height: "10%",
  },
  head: {
    height: "9%",
  },
  OrderStatusWrapper: { height: "70%", width: "100%" },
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
  CancelOrderWrapper: {
    height: "30%",
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
  },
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
    height: "20%",
    width: "100%",
    borderRadius: 6,
    alignItems: "center",
    bottom: 0,
    backgroundColor: "white",
    flexDirection: "row",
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
