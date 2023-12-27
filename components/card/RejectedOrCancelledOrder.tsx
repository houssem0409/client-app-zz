import { toUpper } from "lodash";
import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import moment from "moment";

const RejectedOrCancelledOrder = ({ LastStatus }: any) => {
  return (
    <View style={styles.OrderStatusView}>
      <View testID="status1" style={styles.OrderStatusLine}>
        <View style={styles.OrderStatusTimeCircleWrapper}>
          {toUpper(LastStatus.status) == toUpper(OrderStatus.CANCELED) ||
          toUpper(LastStatus.status) == toUpper(OrderStatus.REJECTED) ? (
            <View style={styles.OrderStatusCancelCircle}></View>
          ) : (
            <View style={styles.OrderStatusInactiveCircle}></View>
          )}
          {LastStatus?.status != "" ? (
            <AppText style={styles.OrderStatusActiveTimeText}>
              {moment(LastStatus?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm")}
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
  );
};
const styles = StyleSheet.create({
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
export default RejectedOrCancelledOrder;
