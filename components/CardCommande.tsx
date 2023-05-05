import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import { pizzaCompositionData } from "../utils";
import { useStore } from "react-redux";

import { Store } from "redux";
import { NavigationContext } from "@react-navigation/native";
import Pizza from "../utils/interfaces/Pizza";

interface CStore {
  currentStore: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface order {
  id: string;
  orderNumber: string;
  deliveredBy: string;
  Client: {
    FullName: string;
    phoneNumber: string;
    address: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
  Store: CStore;
  isPaid: boolean;
  deliveryFees: number;
  totalCost: number;
  Status: string;
  createdAt: string;
  updatedAt: string;
  orderLine: [
    {
      id: string;
      orderNumber: string;
      product: [Pizza];
    }
  ];
  OrderType: string;
  estimatedDeliverytime: number;
}
interface props {
  onTheWay: boolean;
  orderr: order;
}

const CardCommande = ({ onTheWay, orderr }: props) => {
  const date = new Date(orderr?.updatedAt);
  const navigation: any = React.useContext(NavigationContext);

  const formattedDate = `${date.getDate()}/${
    date.getMonth() + 1
  }/${date.getFullYear()}`;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const store = useStore() as Store;

  const dateStr = formattedDate;
  const [day, monthNum, year] = dateStr.split("/");

  const monthName = months[parseInt(monthNum) - 1];
  const dayNum = dateStr.split("/")[0];
  const minutes = Math.floor(orderr?.estimatedDeliverytime / 60);

  const trackOrder = () => {
    try {
      const order = { Order: orderr, Orderline: orderr.orderLine[0] };
      store.dispatch({
        type: "invoiceSlice/setInvoice",
        payload: { order },
      });
    } catch (error) {
      console.log("errorrrr ---------------", error);
    } finally {
      navigation.navigate(
      "AcceptedScreen",
      {
        params: { fromWhere: 'Commandes' }}
      );
    }
  };

  const remainingSeconds = orderr?.estimatedDeliverytime % 60;
  return (
    <Pressable
      testID="container"
      style={[
        onTheWay
          ? {
              backgroundColor: themeColors.ingrediantCompositionColor,
              borderRadius: 9,
              borderWidth: 2,
              borderStyle: "solid",
              borderColor: themeColors.ingrediantCompositionColor,
            }
          : {
              backgroundColor: "#EBEBEB",
              borderRadius: 9,
              borderStyle: "solid",
            },
        styles.wrapperViewContain,
      ]}
      onPress={() => trackOrder()}
    >
      <View
        testID="container"
        style={[
          onTheWay
            ? {
                backgroundColor: themeColors.ingrediantCompositionColor,
                borderRadius: 9,
                borderWidth: 2,
                borderStyle: "solid",
                borderColor: themeColors.ingrediantCompositionColor,
              }
            : {
                backgroundColor: "#EBEBEB",
                borderRadius: 9,
                borderStyle: "solid",
              },
          styles.wrapperView,
        ]}
      >
        <View style={styles.dateView}>
          <AppText
            testID="order-day-test-id"
            fontSize={14}
            fontWeight={400}
            style={styles.highSizeText}
          >
            {dayNum?.length < 2 ? "0" + dayNum : dayNum}
          </AppText>
          <AppText
            testID="order-day-test-id"
            fontSize={14}
            fontWeight={400}
            style={styles.highSizeText}
          >
            {monthName?.substring(0, 3)}
          </AppText>
        </View>

        <View style={{ width: 150 }}>
          {orderr?.orderLine[0]?.product.map((prod: Pizza, index: any) => (
            <View key={index} style={{ marginTop: 15 }}>
             {prod?.name.substring(4) == "Custum" ? (
                  <AppText
                  testID="order-quantity-test-id"
                  fontSize={18}
                  fontWeight={700}
                  style={styles.highSizeText}
                >
                  {prod?.quantity} x Personaliser {prod?.size}
                </AppText>
             ): (
              <AppText
                testID="order-quantity-test-id"
                fontSize={18}
                fontWeight={700}
                style={styles.highSizeText}
              >
                {prod?.quantity} x {prod?.name.substring(4)} {prod?.size}
              </AppText>

             )}
              <AppText
                testID="order-detail-test-id"
                fontWeight={400}
                fontSize={12}
                style={styles.smallText}
              >
                {pizzaCompositionData(prod)}
              </AppText>
            </View>
          ))}
          <AppText fontWeight={400} fontSize={12} style={styles.smallText}>
            {orderr?.Client?.address?.name}
          </AppText>
        </View>
        <View style={styles.viewSolde}>
          <AppText fontWeight={700} fontSize={18} style={styles.highSizeText}>
            {orderr?.totalCost} DT
          </AppText>
        </View>
      </View>
      <View
        style={{
          width: "100%",
          backgroundColor: "#707070",
          borderRadius: 0.4,
          borderStyle: "solid",
          borderColor: "#707070",
          borderWidth: 0.4,
          alignSelf: "center",
        }}
      ></View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          height: 20,
          alignItems: "center",
          paddingHorizontal: 15,
        }}
      >
        <AppText fontSize={10} fontWeight={400} style={{ textAlign: "left" }}>
          Temp estimé pour la livraison ~ {minutes}min and{" "}
          {remainingSeconds.toString().substring(0, 4)} Sec
        </AppText>
        <AppText fontSize={10} fontWeight={400} style={{ textAlign: "right" }}>
          {orderr?.Status}
        </AppText>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapperView: {
    display: "flex",
    flexDirection: "row",
    width: "95%",
    alignSelf: "center",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
  },
  wrapperViewContain: {
    display: "flex",
    width: "95%",
    alignSelf: "center",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 10,
  },
  dateView: {
    height: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 32,
    width: "25%",
  },
  viewSolde: {
    height: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 35,
    width: "25%",
  },
  highSizeText: {
    fontSize: 18,
    fontWeight: "700",
  },
  smallText: {
    fontSize: 12,
    fontWeight: "400",
  },
});
export default CardCommande;
