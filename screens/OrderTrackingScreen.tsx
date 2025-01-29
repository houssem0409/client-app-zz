import React, { useContext, useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { themeColors } from "../utils/Theme/Colors";
import OrderStatusWrapperCard from "../components/card/OrderStatusWrapperCard";
import ContactWrapperCard from "../components/card/ContactWrapperCard";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";

import AppText from "../components/Buttons/AppText";
import TrackHeader from "../components/headers/TrackHeader";
import ModalCancelOrder from "../components/modals/ModalCancelOrder";
import { showCancelButton } from "../utils";
import AnimatedLottieView from "lottie-react-native";
import useAppStateListener from "../utils/useAppStateListener";
import { AppContext } from "../utils/Theme/ThemeContext";
interface CStatus {
  date: string;
  status: string;
}
export const OrderTrackingScreen = ({
  navigation,
}: any): React.ReactElement => {
  const [selectedCall, setSelectedCall] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorCancel, setErrorCancel] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showModalCancelOrder, setShowModalCancelOrder] = useState(false);
  const [loadingCancel, setLoadingCancel] = useState(false);

  const [cancelled, setCancelled] = useState<CStatus>({
    date: "",
    status: "",
  });
  const [load, setLoad] = useState(false);
  const [LastStatus, setLastStatus] = useState<CStatus>({
    date: "",
    status: "",
  });

  const cancelOrder = async () => {
    setShowModalCancelOrder(true);
  };

  const [appStateMessage, setAppStateMessage] = useState('');



  return (
    <Pressable style={{ flex: 1 }} onPress={() => setSelectedCall(false)}>
      <View style={styles.headerNotif}>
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
              setLoad={setLoad}
            />
          </View>
          {load ? (
            <></>
          ) : (
            <>
              <View
                testID="contact-wrapped-card-test-id"
                style={styles.ContactWrapper}
              >
                {loadingCancel ? (
                  <View style={styles.cancelBtnWrapper}>
                    <AnimatedLottieView
                      source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                      autoPlay
                      loop
                      style={styles.animationLoadingStyle}
                      speed={3}
                    />
                  </View>
                ) : (
                  <View style={styles.cancelBtnWrapper}>
                    {showCancelButton(LastStatus) ? (
                      <Pressable
                        onPress={cancelOrder}
                        disabled={Boolean(cancelled) ? true : false}
                        testID="btn-cancel-wrapper-test-id"
                        style={styles.CancelOrderWrapper}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={500}
                          color={themeColors.cancelOrderText}
                          style={{ textAlign: "center" }}
                        >
                          Annuler la commande
                        </AppText>
                      </Pressable>
                    ) : (
                      <></>
                    )}
                  </View>
                )}
              </View>
              <ContactWrapperCard
                selectedCall={selectedCall}
                setSelectedCall={setSelectedCall}
              />
            </>
          )}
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
            setErrorCancel={setErrorCancel}
            setErrorMessage={setErrorMessage}
            setSuccess={setSuccess}
            setSuccessMessage={setSuccessMessage}
            setLastStatus={setLastStatus}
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
  headerNotif: {
    flex: 1,
    backgroundColor: "white",
  },
  animationLoadingStyle: {
    alignSelf: "center",
    width: "15%",
    justifyContent: "center",
    height: "40%",
  },
  cancelBtnWrapper: {
    height: "100%",
    width: "60%",
    justifyContent: "center",
    alignItems: "flex-start",
  },
});
