import { NavigationContext } from "@react-navigation/native";
import { toUpper } from "lodash";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { getOrderHistoryById } from "../../services/Order.service";
import { orderStatusMessage } from "../../utils";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import Pizza from "../../utils/interfaces/Pizza";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import socket from "../../utils/socket/socket";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";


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
        Store: {
          id: string;
          phoneNumber: string;
          name: string;
          address: {
            name: string;
            latitude: number;
            longtitude: number;
          };
        };
        isPaid: boolean;
        deliveryFees: number;
        totalCost: number;
        Status: string;
        createdAt: string;
        updatedAt: string;
        Orderline: {
          id: string;
          orderNumber: string;
          product: [Pizza];
        };

        OrderType: string;
        estimatedDeliverytime: number;
      };
    };
  };
  LastStatus : {
    status : string,
    date : string
  }
  
}

const OrderAcceptedCard = ({ order , LastStatus }: COrder) => {
  const navigation: any = React.useContext(NavigationContext);


  return (
    <View testID="OrderAccepted-test-id">
      <View style={styles.OrderAcceptedTitleWrapper}>
        <View style={styles.OrderAcceptedCircle}></View>
        <AppText fontSize={16} fontWeight={600} style={{height : 24}}>
          {orderStatusMessage(LastStatus?.status)}
        </AppText>
      </View>
      {/* <View style={{ marginLeft : "8%"}}>
        <AppText fontSize={14} fontWeight={400} >Order N° {order?.order?.Order?.orderNumber}</AppText>
      </View> */}
      <View style={styles.OrderAcceptedAddress}>
        {order?.order?.Order.OrderType == "delivery" ? (
          <View>
            <AppText fontSize={16} fontWeight={600}>
              Adresse de livraison
            </AppText>
            <AppText fontSize={16} fontWeight={400} style={{textAlign : "left"}}>
              {order?.order?.Order?.Client?.address?.name}{" "}
            </AppText>
          </View>
        ) : (
          <View>
            <AppText fontSize={16} fontWeight={600}>
              Adresse de ramassage
            </AppText>
            <AppText fontSize={16} fontWeight={400} style={{textAlign : "left"}}>
              {order?.order?.Order?.Store?.address?.name}{" "}
            </AppText>
          </View>
        )}
      </View>

      <Pressable
        testID="btn-track-order-test-id"
        style={styles.OrderAcceptedButtonTrack}
        onPress={() => navigation.navigate("TrackingScreen")}
      >
        <Text style={styles.TrackOrderText}>SuivI de commande</Text>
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
    alignItems : "center"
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
    backgroundColor: "#E1F2EE",
    alignSelf: "center",
    marginTop: 40,
    borderRadius: 6,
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
