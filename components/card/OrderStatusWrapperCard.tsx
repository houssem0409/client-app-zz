import { toUpper } from "lodash";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { getOrderHistoryById } from "../../services/Order.service";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

interface CStatus {
  date: string;
  status: string;
}

const OrderStatusWrapperCard = ({ cancelled, setCancelled }) => {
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

  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );

  const doGetOrderHistoryById = async () => {
    const token = await getFromSecureStorage("token");
    getOrderHistoryById(state.Order.id, token).then((response) => {
      console.log("res ===>", response);

      if (response.success) {
        console.log("response =====>", response.content);

        console.log(
          "fffgggg",
          response.content.order.status.filter(
            (obj) => toUpper(obj.status) === toUpper(OrderStatus.ASSIGNED)
          )
        );

        console.log("ddddd", response.content.order.status);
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
          response.content.order.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
          ) != "undefined"
        ) {
          setConfirmedStatus(
            response.content.order.status.find(
              (status) =>
                toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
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
              (status) => toUpper(status.status) == toUpper(OrderStatus.READY)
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
              (status) => toUpper(status.status) == toUpper(OrderStatus.PICKED)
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
              (status) =>
                toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
            )
          );
        }
      }
    });
  };

  console.log("assigned", assigned);

  useEffect(() => {
    doGetOrderHistoryById();
    socket.on("OrderStatusHistoryUpdate", (data) => {
      console.log("socket ===>", data);

      if (data.orderId == state.Order.id) {
        console.log("last 1", data.status.slice(-1));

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
              (obj) => toUpper(obj.status) === toUpper(OrderStatus.NOTASSIGNED)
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
          data?.status.find(
            (status) => toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
          ) != "undefined"
        ) {
          setConfirmedStatus(
            data?.status.find(
              (status) =>
                toUpper(status.status) == toUpper(OrderStatus.CONFIRMED)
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
              (status) => toUpper(status.status) == toUpper(OrderStatus.READY)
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
              (status) => toUpper(status.status) == toUpper(OrderStatus.PICKED)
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
              (status) =>
                toUpper(status.status) == toUpper(OrderStatus.DELIVERED)
            )
          );
        }
      }
    });
  }, []);
  console.log("last", LastStatus , notAssigned.date);

  return (
    <View>
      {cancelled != undefined ? (
        <View style={styles.OrderStatusView}>
          <View testID="status1" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {cancelled != undefined &&
              toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) ? (
                <View style={styles.OrderStatusCancelCircle}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {notAssigned?.status != "" ? (
                <Text style={styles.OrderStatusActiveTimeText}>
                  {cancelled?.date.split(" ")[1].substring(0,5).substring(0,5)}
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
                La commande est annulée
              </AppText>
            </View>
          </View>
        </View>
      ) : (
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
                  {notAssigned?.date.split(" ")[1].substring(0,5).substring(0,5)}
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
                Commande placée
              </AppText>
            </View>
          </View>
          {state.Order?.OrderType == "delivery" && (
            <View testID="status2" style={styles.OrderStatusLine}>
              <View style={styles.OrderStatusTimeCircleWrapper}>
                {(assigned != undefined  &&
                  toUpper(LastStatus.status) ==
                    toUpper(OrderStatus.ASSIGNED)) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                  <View style={styles.OrderStatusCircleActive}></View>
                ) : (
                  <View style={styles.OrderStatusInactiveCircle}></View>
                )}
                {(assigned?.status != "" &&
                  toUpper(LastStatus.status) ==
                    toUpper(OrderStatus.ASSIGNED)) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                  <Text style={styles.OrderStatusActiveTimeText}>
                    {assigned?.date.split(" ")[1].substring(0,5)}
                  </Text>
                ) : (
                  <Text style={styles.OrderStatusActiveTimeText}></Text>
                )}
              </View>
              <AppText fontSize={16} fontWeight={400}>
                La commande est acceptée
              </AppText>
            </View>
          )}
          <View testID="status3" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {(confirmedStatus != undefined &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {(confirmedStatus?.status != "" &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                <Text style={styles.OrderStatusActiveTimeText}>
                  {confirmedStatus?.date.split(" ")[1].substring(0,5)}
                </Text>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>
                En cours de préparation
              </AppText>
            </View>
          </View>
          <View testID="status4" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {(readyStatus != undefined &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {(readyStatus?.status != "" &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ? (
                <Text style={styles.OrderStatusActiveTimeText}>
                  {readyStatus?.date.split(" ")[1].substring(0,5)}
                </Text>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>
                Prête à être livré
              </AppText>
            </View>
          </View>
          {state.Order?.OrderType == "delivery" && (
            <View testID="status5" style={styles.OrderStatusLine}>
              <View style={styles.OrderStatusTimeCircleWrapper}>
                {pickedUp != undefined ? (
                  <View style={styles.OrderStatusCircleActive}></View>
                ) : (
                  <View style={styles.OrderStatusInactiveCircle}></View>
                )}
                {pickedUp?.status != "" ? (
                  <Text style={styles.OrderStatusActiveTimeText}>
                    {pickedUp?.date.split(" ")[1].substring(0,5)}
                  </Text>
                ) : (
                  <Text style={styles.OrderStatusActiveTimeText}></Text>
                )}
              </View>
              <View>
                <AppText fontSize={16} fontWeight={400}>
                  Prise en charge par le livreur
                </AppText>
              </View>
            </View>
          )}
          <View testID="status5" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {delivered != undefined ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {delivered?.status != "" ? (
                <Text style={styles.OrderStatusActiveTimeText}>
                  {delivered?.date.split(" ")[1].substring(0,5)}
                </Text>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>
                La commande est livré
              </AppText>
            </View>
          </View>
        </View>
      )}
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
  OrderStatusActiveTimeText: { fontSize: 16, fontWeight: "700", width: "60%" },
  OrderStatusActiveDescription: { fontSize: 16, fontWeight: "700" },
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
