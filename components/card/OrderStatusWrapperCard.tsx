import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

const OrderStatusWrapperCard = ({ orderStatus }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );
  const [deliveryTime , setDeliveryTime] = useState<any>("")
  const [beingPrepared , setBeingPrepared] = useState<any>("")

  console.log("updatedAt ===>",state?.Order?.updatedAt.split("T")[1].substring(0,5));
  console.log("updatedAt ===>",state?.Order?.id);

  useEffect(() => {
      if(state?.Order?.Status == "delivered"){
        setDeliveryTime(state?.Order?.updatedAt.split("T")[1].substring(0,5))
      }else if(state?.Order?.Status == "beingPrepared"){
        setBeingPrepared(state?.Order?.updatedAt.split("T")[1].substring(0,5))
      }
  }, [state?.Order?.updatedAt])
  return (
    <View>
      <View testID="orderTrackingTitle" style={styles.OrderTrackingView}>
        <AppText
          fontSize={22}
          fontWeight={700}
          style={styles.OrderTrackingText}
        >
          Order Tracking
        </AppText>
      </View>
      <View style={styles.OrderStatusView}>
        <View testID="status1" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusCircleActive}></View>

            <Text style={styles.OrderStatusActiveTimeText}>{state?.Order?.createdAt.split("T")[1].substring(0,5)}</Text>
          </View>
          <View>
            <AppText
              fontSize={16}
              fontWeight={700}
              style={styles.OrderStatusActiveDescription}
            >
              Order Placed
            </AppText>
          </View>
        </View>
        <View testID="status2" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            {state?.Order?.Status != "notAssigned" ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
             {state?.Order?.Status != "notAssigned" ? (
            <Text style={styles.OrderStatusActiveTimeText}>{deliveryTime}</Text>
             ): 
             (
              <Text style={styles.OrderStatusActiveTimeText}></Text>

             )}
          </View>
          <AppText fontSize={16} fontWeight={400}>
            Order is Accepted
          </AppText>
        </View>
        <View testID="status3" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
          {state?.Order?.Status != "notAssigned" &&  state?.Order?.Status != "delivered" ? (
              <View style={styles.OrderStatusCircleActive}></View>
            ) : (
              <View style={styles.OrderStatusInactiveCircle}></View>
            )}
              {state?.Order?.Status != "notAssigned" &&  state?.Order?.Status != "delivered" ? (
            <Text style={styles.OrderStatusActiveTimeText}>{beingPrepared}</Text>
            ) : (
              <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Order is being prepared
            </AppText>
          </View>
        </View>
        <View testID="status4" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusInactiveCircle}></View>
            <Text style={styles.OrderStatusActiveTimeText}></Text>
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Ready to delivery
            </AppText>
          </View>
        </View>
        <View testID="status5" style={styles.OrderStatusLine}>
          <View style={styles.OrderStatusTimeCircleWrapper}>
            <View style={styles.OrderStatusInactiveCircle}></View>
            <Text style={styles.OrderStatusActiveTimeText}></Text>
          </View>
          <View>
            <AppText fontSize={16} fontWeight={400}>
              Picked up by the delivery agent
            </AppText>
          </View>
        </View>
      </View>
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
});

export default OrderStatusWrapperCard;
