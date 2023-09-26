import React, { useEffect, useMemo, useState } from "react";
import { View, StyleSheet, Modal, Pressable } from "react-native";
import IconInvoice from "react-native-vector-icons/Entypo";
import OrderPlacedImageSmall from "../../assets/OrderPlacedImageSmall.svg";
import OrderAcceptedImageSmall from "../../assets/OrderAcceptedImageSmall.svg";
import OrderConfirmedImageSmall from "../../assets/OrderConfirmedImageSmall.svg";
import OrderReadyImageSmall from "../../assets/OrderReadyImageSmall.svg";
import OrderPickedImageSmall from "../../assets/OrderPickedImageSmall.svg";
import OrderDeliveredImageSmall from "../../assets/OrderDeliveredImageSmall.svg";
import AppText from "../Buttons/AppText";
import { useIsFocused } from "@react-navigation/native";
import {
  doSetStatusTrack,
  progressPercent,
  progressPercentPickup,
  verifyAssignedStatus,
  verifyConfirmedStatus,
  verifyPickedStatus,
  verifyReadyStatus,
} from "../../utils";
import { ProgressBar } from "react-native-paper";

import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { getOrderHistoryById } from "../../services/Order.service";
import socket from "../../utils/socket/socket";
import moment from "moment";
import AnimatedLottieView from "lottie-react-native";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import { toUpper } from "lodash";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import ModalInvoiceFullScreen from "../modals/ModalInvoiceFullScreen";
import Icon from "react-native-vector-icons/AntDesign";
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
          console.log("network error");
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
        console.log(error);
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
      <View
        style={{
          flex: 1,
          height: "100%",
          marginHorizontal: 10,
        }}
      >
        {loading ? (
          <View
            style={[
              Boolean(delivered)
                ? { backgroundColor: "#FEBF3F" }
                : { backgroundColor: "#FEBF3F" },
              {
                height: "70%",
                borderRadius: 8,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.2,
                shadowRadius: 16,
                justifyContent: "center",
              },
              styles.greyedOutContainer,
            ]}
          >
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "100%",
                height: "50%",
                justifyContent: "center",
              }}
              speed={3}
            />
          </View>
        ) : order?.OrderType == "delivery" ? (
          <View
            style={[
              LastStatus.status == OrderStatus.DELIVERED
                ? { backgroundColor: "#159B7B" }
                : { backgroundColor: "#FEBF3F" },
              {
                height: "70%",

                borderRadius: 8,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.2,
                shadowRadius: 16,
              },
            ]}
          >
            <View
              style={{
                padding: 5,
                paddingTop: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 15,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
              }}
            >
              <AppText
                color={
                  LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                }
                fontSize={10}
                fontWeight={700}
              >
                ORDER N° {order?.orderNumber}
              </AppText>
              <View style={{ flexDirection: "row" }}>
                <Pressable
                  style={{ flexDirection: "row", marginRight: 10 }}
                  onPress={() => {
                    setShowModalInvoice(true);
                  }}
                >
                  <View style={{ marginHorizontal: 5 }}>
                    <IconInvoice
                      color={
                        LastStatus.status == OrderStatus.DELIVERED
                          ? "#fff"
                          : "#000"
                      }
                      name="text-document"
                    />
                  </View>
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={10}
                    fontWeight={700}
                  >
                    Facture
                  </AppText>
                </Pressable>
                <Pressable
                  style={{}}
                  onPress={() => {
                    setDisplayIncommingOrder(false);
                    doGetIncommingOrders();
                  }}
                >
                  <Icon name="close" size={16} style={{ textAlign: "right" }} />
                </Pressable>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                marginTop: 10,
              }}
            >
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPlacedImageSmall />

                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  PLACEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderAcceptedImageSmall
                  style={[
                    verifyAssignedStatus(assigned, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  ACCEPTEE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderConfirmedImageSmall
                  style={[
                    verifyConfirmedStatus(confirmedStatus, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  EN COURS
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderReadyImageSmall
                  style={[
                    verifyReadyStatus(readyStatus, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  PRETE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPickedImageSmall
                  style={[
                    verifyPickedStatus(pickedUp, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  EN ROUTE
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderDeliveredImageSmall
                  style={[
                    Boolean(delivered) &&
                    toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />
                <AppText
                  color={
                    LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  DELIVREE
                </AppText>
              </View>
            </View>

            <View>
              <View
                style={{
                  width: "90%",
                  alignSelf: "center",
                  marginTop: 5,
                  borderRadius: 5,
                }}
              >
                <ProgressBar
                  progress={
                    progressPercent(LastStatus) != null
                      ? progressPercent(LastStatus)
                      : 0
                  }
                  color={
                    LastStatus.status == OrderStatus.DELIVERED
                      ? "#20F3C1"
                      : "#159B7B"
                  }
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                  marginTop: 10,
                }}
              >
                {notAssigned?.status != "" ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {verifyAssignedStatus(assigned, LastStatus) ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(
                      confirmedStatus?.date,
                      "DD/MM/YYYY HH:mm:ss"
                    ).format("HH:mm") == "Invalid date"
                      ? "-- : --"
                      : moment(
                          confirmedStatus?.date,
                          "DD/MM/YYYY HH:mm:ss"
                        ).format("HH:mm")}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {verifyReadyStatus(readyStatus, LastStatus) ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {verifyPickedStatus(pickedUp, LastStatus) ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {Boolean(delivered) &&
                LastStatus?.status == OrderStatus.DELIVERED ? (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
              </View>
            </View>
          </View>
        ) : (
          <View
            style={[
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? { backgroundColor: "#159B7B" }
                : { backgroundColor: "#FEBF3F" },
              {
                height: "70%",

                borderRadius: 8,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.2,
                shadowRadius: 16,
              },
            ]}
          >
            <View
              style={{
                padding: 5,
                paddingTop: 15,
                flexDirection: "row",
                justifyContent: "space-between",
                paddingHorizontal: 35,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
              }}
            >
              <AppText
                color={
                  toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                    ? "#fff"
                    : "#000"
                }
                fontSize={10}
                fontWeight={700}
              >
                ORDER N° {order?.orderNumber}
              </AppText>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  width: "75%",
                }}
              >
                <Pressable
                  style={{ flexDirection: "row" }}
                  onPress={() => {
                    setShowModalInvoice((showModalInvoice) => true);
                  }}
                >
                  <View style={{ marginHorizontal: 5 }}>
                    <IconInvoice
                      color={
                        toUpper(LastStatus?.status) ==
                        toUpper(OrderStatus.TAKEN)
                          ? "#fff"
                          : "#000"
                      }
                      name="text-document"
                    />
                  </View>
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={10}
                    fontWeight={700}
                  >
                    Facture
                  </AppText>
                </Pressable>
                <Pressable
                  style={{ marginLeft: 10 }}
                  onPress={() => {
                    setDisplayIncommingOrder(false);
                    doGetIncommingOrders();
                  }}
                >
                  <Icon name="close" size={16} style={{ textAlign: "right" }} />
                </Pressable>
              </View>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                marginTop: 10,
              }}
            >
              <View style={{ justifyContent: "flex-end" }}>
                <OrderPlacedImageSmall />

                <AppText
                  color={
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? "#fff"
                      : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  PLACEE
                </AppText>
              </View>

              <View style={{ justifyContent: "flex-end" }}>
                <OrderConfirmedImageSmall
                  style={[
                    verifyConfirmedStatus(confirmedStatus, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? "#fff"
                      : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  EN COURS
                </AppText>
              </View>
              <View style={{ justifyContent: "flex-end" }}>
                <OrderReadyImageSmall
                  style={[
                    verifyReadyStatus(readyStatus, LastStatus)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />

                <AppText
                  color={
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? "#fff"
                      : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  PRETE
                </AppText>
              </View>

              <View style={{ justifyContent: "flex-end" }}>
                <OrderDeliveredImageSmall
                  style={[
                    Boolean(taken) &&
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? { opacity: 1 }
                      : { opacity: 0.4 },
                  ]}
                />
                <AppText
                  color={
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? "#fff"
                      : "#000"
                  }
                  style={{ marginTop: 5 }}
                  fontSize={7}
                  fontWeight={700}
                >
                  IMPORTER
                </AppText>
              </View>
            </View>

            <View>
              <View
                style={{
                  width: "90%",
                  alignSelf: "center",
                  marginTop: 5,
                  borderRadius: 5,
                }}
              >
                <ProgressBar
                  progress={
                    progressPercentPickup(LastStatus) != null
                      ? progressPercent(LastStatus)
                      : 0
                  }
                  color={
                    toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                      ? "#20F3C1"
                      : "#159B7B"
                  }
                />
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                  marginTop: 10,
                }}
              >
                {notAssigned?.status != "" ? (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}

                {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(
                      confirmedStatus?.date,
                      "DD/MM/YYYY HH:mm:ss"
                    ).format("HH:mm") == "Invalid date"
                      ? "-- : --"
                      : moment(
                          confirmedStatus?.date,
                          "DD/MM/YYYY HH:mm:ss"
                        ).format("HH:mm")}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
                {verifyReadyStatus(readyStatus, LastStatus) ? (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      LastStatus.status == OrderStatus.DELIVERED
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}

                {Boolean(taken) &&
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN) ? (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    {moment(taken?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(taken?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
                ) : (
                  <AppText
                    color={
                      toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                        ? "#fff"
                        : "#000"
                    }
                    fontSize={8}
                    fontWeight={700}
                  >
                    --:--
                  </AppText>
                )}
              </View>
            </View>
          </View>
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
  },
});

export default QuickAccessTrack;
