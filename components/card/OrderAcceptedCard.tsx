import { NavigationContext } from "@react-navigation/native";
import React from "react";
import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { string } from "yup";
import Pizza from "../../utils/interfaces/Pizza";
import { Store } from "../../utils/mock/PizzaClientDataList";
import { themeColors } from "../../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";

interface CStore {
  id: string;
  phoneNumber: string;
  name: string;
  adresses: {
    name: string;
    latitude: number;
    longtitude: number;
  };
}
interface COrder {
  order: {
    order: {
      Order: {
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
        OrderType: any;
        estimatedDeliverytime: number;
      };
    };
  };
}

const OrderAcceptedCard = ({ order }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  // const state = useSelector(
  //   (state: any) => state.entities.invoiceSlice.product
  // );

  return (
    <View testID="OrderAccepted-test-id">
      <View style={styles.OrderAcceptedTitleWrapper}>
        <View style={styles.OrderAcceptedCircle}></View>
        <AppText fontSize={22} fontWeight={700}>
          commande acceptée
        </AppText>
      </View>
      <View style={styles.OrderAcceptedAddress}>
        {order?.order?.Order.OrderType == "delivery" ? (
          <View>
            <AppText fontSize={16} fontWeight={700}>
              Adresse de livraison
            </AppText>
            <AppText fontSize={16} fontWeight={400}>
              {order?.order?.Order?.Client?.address?.name}{" "}
            </AppText>
          </View>
        ) : (
          <View>
            <AppText fontSize={16} fontWeight={700}>
            Adresse de ramassage
            </AppText>
            <AppText fontSize={16} fontWeight={400}>
              {order?.order?.Order?.Store?.address?.name}{" "}
            </AppText>
          </View>
        )}
      </View>

      <Pressable
        testID="btn-track-order-test-id"
        style={styles.OrderAcceptedButtonTrack}
        onPress={() => navigation.navigate("OrderTracking")}
      >
        <Text style={styles.TrackOrderText}>Suivre la commande</Text>
        <View style={styles.TrackOrderImageWrapper}>
          <Image
            style={styles.TrackOrderImage}
            source={require("./../../assets/tracking.png")}
          />
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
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
  OrderAcceptedAddress: {
    height: "30%",
    width: "100%",
    justifyContent: "center",
    paddingLeft: 30,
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
});

export default OrderAcceptedCard;
