import { toUpper } from "lodash";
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
interface CStatus {
  date: string;
  status: string;
}

const OrderStatusWrapperCard = ({
  setCancelled,
  LastStatus,
  setLastStatus,
  setLoad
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
    (state: Storage) => state.entities.invoiceSlice.product.order
  );

  const doGetOrderHistoryById = async () => {
    setLoading(true);
    setLoad(true)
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
          style={{
            alignSelf: "center",
            width: "100%",
            height: "80%",
            justifyContent: "center",
          }}
        />
      ) : (
        <View>
          {toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) ||
          toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
            <View style={styles.OrderStatusView}>
              <View testID="status1" style={styles.OrderStatusLine}>
                <View style={styles.OrderStatusTimeCircleWrapper}>
                  {toUpper(LastStatus.status) ==
                    toUpper(OrderStatus.CANCELED) ||
                  toUpper(LastStatus.status) ==
                    toUpper(OrderStatus.REJECTED) ? (
                    <View style={styles.OrderStatusCancelCircle}></View>
                  ) : (
                    <View style={styles.OrderStatusInactiveCircle}></View>
                  )}
                  {LastStatus?.status != "" ? (
                    <AppText style={styles.OrderStatusActiveTimeText}>
                      {moment(LastStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                    </AppText>
                  ) : (
                    <Text style={styles.OrderStatusActiveTimeText}></Text>
                  )}
                </View>
                <View>
                  <AppText
                    fontSize={16}
                    fontWeight={600}
                    style={styles.OrderStatusActiveDescription}
                  >
                    La commande est annulée
                  </AppText>
                </View>
              </View>
            </View>
          ) : state?.Order?.OrderType == "delivery" ? (
            <View style={styles.OrderStatusView}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  height: "100%",
                }}
              >
                <View
                  style={{
                    height: "100%",
                    width: "15%",
                    justifyContent: "flex-start",
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      zIndex: 1,
                      height: "90%",
                      alignSelf: "center",
                    }}
                  >
                    <DashedLine
                      dashLength={10}
                      dashThickness={2}
                      dashGap={5}
                      dashColor="#159B7B"
                      axis="vertical"
                      style={{
                        height: "20%",

                        alignSelf: "center",
                        marginVertical: 5,
                      }}
                    />
                    {verifyAssignedStatus(assigned, LastStatus) ? (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}

                    {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}
                    {verifyReadyStatus(readyStatus, LastStatus) ? (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}
                    {verifyPickedStatus(pickedUp, LastStatus) ? (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={10}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "20%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}
                  </View>

                  <View
                    style={{
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "space-between",
                      position: "absolute",
                      zIndex: 1,
                    }}
                  >
                    {notAssigned?.status != "" ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}
                    {verifyAssignedStatus(assigned, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {verifyReadyStatus(readyStatus, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {verifyPickedStatus(pickedUp, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {Boolean(delivered) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}
                  </View>
                </View>
                <View
                  style={{
                    width: "85%",
                    height: "100%",
                    paddingVertical: 15,
                    justifyContent: "center",
                  }}
                >
                  <View
                    style={{
                      width: "100%",
                      height: "18%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View style={{ width: "40%", backgroundColor: "white" }}>
                      <SVGImgPlaced style={{ alignSelf: "center" }} />
                    </View>
                    <View style={{ width: "60%", backgroundColor: "#fff" }}>
                      <AppText fontSize={12} fontWeight={700} color="black">
                        COMMANDE PLACEE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Nous Avons Récu Votre Commande Avec Succès
                      </AppText>
                      {notAssigned?.status != "" ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(
                            notAssigned?.date,
                            "DD/MM/YYYY HH:mm:ss"
                          ).format("HH:mm") == "Invalid date"
                            ? "-- : --"
                            : moment(
                                notAssigned?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      height: "18%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(verifyAssignedStatus(assigned, LastStatus))
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        { width: "40%", backgroundColor: "white" },
                      ]}
                    >
                      <SVGImgAccepted style={{ alignSelf: "center" }} />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        COMMANDE ACCEPTEE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Commande a été Acceptée
                      </AppText>
                      {verifyAssignedStatus(assigned, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                            "HH:mm"
                          ) == "Invalid date"
                            ? "-- : --"
                            : moment(
                                assigned?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      height: "18%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(
                          verifyConfirmedStatus(confirmedStatus, LastStatus)
                        )
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        { width: "40%", backgroundColor: "white" },
                      ]}
                    >
                      <SVGImgConfirmed style={{ alignSelf: "center" }} />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        EN COURS DE PREPARATION
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Pizza est en cours de preparation
                      </AppText>
                      {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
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
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      height: "18%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(verifyReadyStatus(readyStatus, LastStatus))
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        {
                          width: "40%",
                          backgroundColor: "white",
                          justifyContent: "center",
                        },
                      ]}
                    >
                      <SVGImgReady style={{ alignSelf: "center" }} />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        PRETE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Pizza est Prete
                      </AppText>
                      {verifyReadyStatus(readyStatus, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(
                            readyStatus?.date,
                            "DD/MM/YYYY HH:mm:ss"
                          ).format("HH:mm") == "Invalid date"
                            ? "-- : --"
                            : moment(
                                readyStatus?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      height: "20%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(verifyPickedStatus(pickedUp, LastStatus))
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        {
                          width: "40%",
                          backgroundColor: "white",
                          justifyContent: "center",
                        },
                      ]}
                    >
                      <SVGImgPicked
                        fontSize={10}
                        style={{ alignSelf: "center" }}
                      />
                    </View>
                    <View style={{ width: "60%", justifyContent: "flex-end" }}>
                      <AppText fontSize={12} fontWeight={700} color="black">
                        RECUPEREE PAR LE LIVREUR
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Pizza est en route
                      </AppText>

                      {verifyPickedStatus(pickedUp, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                            "HH:mm"
                          ) == "Invalid date"
                            ? "-- : --"
                            : moment(
                                pickedUp?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      height: "18%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(delivered) ? { opacity: 0.4 } : { opacity: 1 },
                        { width: "40%", backgroundColor: "white" },
                      ]}
                    >
                      <SVGImgDelivered
                        fontSize={10}
                        style={{ alignSelf: "center" }}
                      />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "center",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        LIVREE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Bon Appetit
                      </AppText>
                      {Boolean(delivered?.status) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(
                            delivered?.date,
                            "DD/MM/YYYY HH:mm:ss"
                          ).format("HH:mm") == "Invalid date"
                            ? "-- : --"
                            : moment(
                                delivered?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.OrderStatusView}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  height: "100%",
                }}
              >
                <View
                  style={{
                    height: "100%",
                    width: "15%",
                    justifyContent: "flex-start",
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      zIndex: 1,
                      height: "90%",
                      alignSelf: "center",
                    }}
                  >
                    <DashedLine
                      dashLength={15}
                      dashThickness={2}
                      dashGap={5}
                      dashColor="#159B7B"
                      axis="vertical"
                      style={{
                        height: "33%",

                        alignSelf: "center",
                        marginVertical: 5,
                      }}
                    />

                    {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                      <DashedLine
                        dashLength={15}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "33%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={15}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "33%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}
                    {verifyReadyStatus(readyStatus, LastStatus) ? (
                      <DashedLine
                        dashLength={15}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#159B7B"
                        axis="vertical"
                        style={{
                          height: "33%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    ) : (
                      <DashedLine
                        dashLength={15}
                        dashThickness={2}
                        dashGap={5}
                        dashColor="#e1e1e1"
                        axis="vertical"
                        style={{
                          height: "33%",

                          alignSelf: "center",
                          marginVertical: 5,
                        }}
                      />
                    )}
                  </View>

                  <View
                    style={{
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "space-between",
                      position: "absolute",
                      zIndex: 1,
                    }}
                  >
                    {notAssigned?.status != "" ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {verifyReadyStatus(readyStatus, LastStatus) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}

                    {Boolean(taken) &&
                    toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ? (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#159B7B",
                          borderRadius: 500,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          style={{
                            height: "70%",
                            width: "70%",
                            resizeMode: "contain",
                          }}
                          source={require("./../../assets/CheckedImage.png")}
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          height: 30,
                          width: 30,
                          backgroundColor: "#fff",
                          borderRadius: 500,
                          borderColor: "#159B7B",
                          borderWidth: 2,
                        }}
                      ></View>
                    )}
                  </View>
                </View>
                <View
                  style={{
                    width: "85%",
                    height: "100%",
                    paddingVertical: 15,
                    justifyContent: "space-between",
                  }}
                >
                  <View
                    style={{
                      width: "100%",
                      backgroundColor: "white",
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ width: "40%", backgroundColor: "white" }}>
                      <SVGImgPlaced style={{ alignSelf: "center" }} />
                    </View>
                    <View style={{ width: "60%", backgroundColor: "#fff" }}>
                      <AppText fontSize={12} fontWeight={700} color="black">
                        COMMANDE PLACEE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Nous Avons Récu Votre Commande Avec Succès
                      </AppText>
                      {notAssigned?.status != "" ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(
                            notAssigned?.date,
                            "DD/MM/YYYY HH:mm:ss"
                          ).format("HH:mm") == "Invalid date"
                            ? "-- : --"
                            : moment(
                                notAssigned?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>

                  <View
                    style={{
                      width: "100%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(
                          verifyConfirmedStatus(confirmedStatus, LastStatus)
                        )
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        { width: "40%", backgroundColor: "white" },
                      ]}
                    >
                      <SVGImgConfirmed style={{ alignSelf: "center" }} />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        EN COURS DE PREPARATION
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Pizza est en cours de preparation
                      </AppText>
                      {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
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
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                  <View
                    style={{
                      width: "100%",
                      backgroundColor: "white",
                      flexDirection: "row",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(verifyReadyStatus(readyStatus, LastStatus))
                          ? { opacity: 0.4 }
                          : { opacity: 1 },
                        {
                          width: "40%",
                          backgroundColor: "white",
                          justifyContent: "center",
                        },
                      ]}
                    >
                      <SVGImgReady style={{ alignSelf: "center" }} />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        PRETE
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Votre Pizza est Prete
                      </AppText>
                      {verifyReadyStatus(readyStatus, LastStatus) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
                        >
                          {moment(
                            readyStatus?.date,
                            "DD/MM/YYYY HH:mm:ss"
                          ).format("HH:mm") == "Invalid date"
                            ? "-- : --"
                            : moment(
                                readyStatus?.date,
                                "DD/MM/YYYY HH:mm:ss"
                              ).format("HH:mm")}
                        </AppText>
                      ) : (
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>

                  <View
                    style={{
                      width: "100%",
                      backgroundColor: "white",
                      flexDirection: "row",
                      justifyContent: "flex-end",
                    }}
                  >
                    <View
                      style={[
                        !Boolean(taken) ? { opacity: 0.4 } : { opacity: 1 },
                        { width: "40%", backgroundColor: "white" },
                      ]}
                    >
                      <SVGImgDelivered
                        fontSize={10}
                        style={{ alignSelf: "center" }}
                      />
                    </View>
                    <View
                      style={{
                        width: "60%",
                        backgroundColor: "#fff",
                        justifyContent: "flex-end",
                      }}
                    >
                      <AppText fontSize={12} fontWeight={700} color="black">
                        iMPORTER
                      </AppText>
                      <AppText fontSize={12} fontWeight={500} color="gray">
                        Bon Appetit
                      </AppText>
                      {Boolean(taken?.status) ? (
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          color="#159B7B"
                          style={styles.OrderStatusActiveTimeText}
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
                        <Text style={styles.OrderStatusActiveTimeText}></Text>
                      )}
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>
      )}
    </>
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
    // marginTop: 30,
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
  OrderStatusActiveTimeText: { fontSize: 16, fontWeight: "700", width: "60%" },
  OrderStatusActiveDescription: {},
  OrderStatusInactiveCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  OrderStatusCancelCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
    backgroundColor: themeColors.cancelOrder,
  },
});

export default OrderStatusWrapperCard;
