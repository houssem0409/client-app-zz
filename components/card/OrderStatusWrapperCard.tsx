import { last, toUpper } from "lodash";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { getOrderHistoryById } from "../../services/Order.service";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import moment from "moment";
import { useIsFocused } from "@react-navigation/native";
interface CStatus {
  date: string;
  status: string;
}

const OrderStatusWrapperCard = ({
  cancelled,
  setCancelled,
  LastStatus,
  setLastStatus,
}) => {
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

  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );

  const doGetOrderHistoryById = async () => {
    const token = await getFromSecureStorage("token");
    getOrderHistoryById(state.Order.id, token).then((response) => {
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
        if (
          response.content.order.status
            .filter(
              (obj) => toUpper(obj.status) == toUpper(OrderStatus.REJECTED)
            )
            .slice(-1)[0] != "undefined"
        ) {
          setRejected(
            response.content.order.status
              .filter(
                (obj) => toUpper(obj.status) == toUpper(OrderStatus.REJECTED)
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
        if (data.orderId == state.Order.id) {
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
          if (
            data?.status
              .filter(
                (status) =>
                  toUpper(status.status) == toUpper(OrderStatus.REJECTED)
              )
              .slice(-1)[0] != "undefined"
          ) {
            setRejected(
              data?.status
                .filter(
                  (status) =>
                    toUpper(status.status) == toUpper(OrderStatus.REJECTED)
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
  console.log(
    (Boolean(confirmedStatus?.status) &&
      LastStatus.status.toUpperCase() == OrderStatus.CONFIRMED.toUpperCase()) ||
      LastStatus.status.toUpperCase() == OrderStatus.READY.toUpperCase() ||
      LastStatus.status.toUpperCase() == OrderStatus.PICKED.toUpperCase() ||
      LastStatus.status.toUpperCase() == OrderStatus.DELIVERED.toUpperCase()
  );
  console.log(
    typeof moment(confirmedStatus?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm")
  );

  console.log(
    "1",
    confirmedStatus,
    "2",
    readyStatus,
    "3",
    pickedUp,
    "4",
    delivered,
    LastStatus
  );

  return (
    <View>
      {toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) ||
      toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
        <View style={styles.OrderStatusView}>
          <View testID="status1" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {
              (toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) || toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED)  ) ? (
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
             
              ): (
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
                <AppText style={styles.OrderStatusActiveTimeText}>
                  {moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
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
                Commande placée
              </AppText>
            </View>
          </View>
          {state.Order?.OrderType == "delivery" && (
            <View testID="status2" style={styles.OrderStatusLine}>
              <View style={styles.OrderStatusTimeCircleWrapper}>
                {(assigned != undefined &&
                  toUpper(LastStatus.status) ==
                    toUpper(OrderStatus.ASSIGNED)) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.CONFIRMED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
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
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                  <AppText style={styles.OrderStatusActiveTimeText}>
                    {moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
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
              {(Boolean(confirmedStatus?.status) &&
                LastStatus.status.toUpperCase() ==
                  OrderStatus.CONFIRMED.toUpperCase()) ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.READY.toUpperCase() ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.PICKED.toUpperCase() ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.DELIVERED.toUpperCase() ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {(Boolean(confirmedStatus?.status) &&
                LastStatus.status.toUpperCase() ==
                  OrderStatus.CONFIRMED.toUpperCase()) ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.READY.toUpperCase() ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.PICKED.toUpperCase() ||
              LastStatus.status.toUpperCase() ==
                OrderStatus.DELIVERED.toUpperCase() ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                <AppText style={styles.OrderStatusActiveTimeText}>
                  {moment(confirmedStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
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
            <View>
              <AppText fontSize={16} fontWeight={400}>
                En cours de préparation
              </AppText>
            </View>
          </View>
          <View testID="status4" style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              {(Boolean(readyStatus?.status) &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {(Boolean(readyStatus?.status) &&
                toUpper(LastStatus.status) == toUpper(OrderStatus.READY)) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.PICKED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
              toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                <AppText style={styles.OrderStatusActiveTimeText}>
                  {moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                </AppText>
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
                {Boolean(pickedUp) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                  <View style={styles.OrderStatusCircleActive}></View>
                ) : (
                  <View style={styles.OrderStatusInactiveCircle}></View>
                )}
                {Boolean(pickedUp?.status) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.TAKEN) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.DELIVERED) ||
                toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
                  <AppText style={styles.OrderStatusActiveTimeText}>
                    {moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                      "HH:mm"
                    ) == "Invalid date"
                      ? "-- : --"
                      : moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                          "HH:mm"
                        )}
                  </AppText>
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
              {Boolean(delivered) ? (
                <View style={styles.OrderStatusCircleActive}></View>
              ) : (
                <View style={styles.OrderStatusInactiveCircle}></View>
              )}
              {Boolean(delivered?.status) ? (
                <AppText style={styles.OrderStatusActiveTimeText}>
                  {moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                </AppText>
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
