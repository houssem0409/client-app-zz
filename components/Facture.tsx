import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import FactureCardItem from "./card/FactureCardItem";
import { invoice } from "../utils/mock/IngrediantFakeData";
import { Product } from "../utils/mock/PizzaClientDataList";
import { totalPrice } from "../utils";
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
interface COrder {
  order: {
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
    Orderline: {
      id: string;
      orderNumber: string;
      product: [Pizza];
    };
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
      Orderline: {
        id: string;
        orderNumber: string;
        product: [Pizza];
      };
      OrderType: any;
      estimatedDeliverytime: number;
    };
    OrderType: any;
    estimatedDeliverytime: number;
  };
}
interface props {
  order: COrder;
  setModalHidden: (args: boolean) => void;
}

const Facture = ({ order, setModalHidden }: props) => {
  return (
    <View style={[styles.container]}>
      <View testID="close-btn-test-id" style={{ alignSelf: "flex-end" }}>
        <Pressable onPress={() => setModalHidden(false)}>
          <Text>Fermer</Text>
        </Pressable>
      </View>
      <View
        testID="facture-head-test-id"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
          marginTop: 25,
        }}
      >
        <AppText
          fontSize={22}
          fontWeight={700}
          style={{ fontSize: 22, fontWeight: "700" }}
        >
          Facture n°1
        </AppText>
        <Pressable
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-end",
            width: "40%",
            alignItems: "center",
          }}
        >
          <Pressable>
            <AppText fontSize={12} style={{ marginRight: 5 }}>
              Télécharger
            </AppText>
          </Pressable>
          <Icon name="angle-double-down" />
        </Pressable>
      </View>
      <View style={{ height: "40%" }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ height: "60%" }}>
            <View testID="container-products-test-id">
              {order?.order?.Orderline?.product?.map((pizza: Pizza, index) => (
                <View testID="container-product-test-id" key={index}>
                  <FactureCardItem pizza={pizza} />
                </View>
              ))}
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 20,
              }}
            >
              <AppText fontSize={18} fontWeight={400}>
                Livraison
              </AppText>
              <AppText fontSize={20} fontWeight={400}>
                3000
              </AppText>
            </View>
            <View
              style={{
                height: "0%",
                width: "90%",
                borderWidth: 1,
                borderColor: "#e2e2e2",
                borderStyle: "solid",
                alignSelf: "center",
                marginTop: 20,
              }}
            ></View>
          </View>
        </ScrollView>
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
          marginTop: 10,
        }}
      >
        <AppText fontSize={18} fontWeight={700}>
          Total
        </AppText>
        <AppText testID="total-test-id" fontSize={18} fontWeight={700}>
          {order?.order?.Order?.totalCost.toFixed(3)} DT
        </AppText>
      </View>
      <View
        style={{
          paddingTop: 20,
          height: "27%",
          width: "45%",
          alignSelf: "center",
        }}
      >
        <Image
          style={{ height: "100%", width: "100%", resizeMode: "contain" }}
          source={require("./../assets/QRcode.png")}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "30%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "85%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
    padding: 10,
  },
  closebtn: {
    height: 25,
    width: 25,
    backgroundColor: "yellow",
    justifyContent: "center",
    alignSelf: "flex-end",
    borderRadius: 12,
    alignItems: "center",
  },
  defaultpizzawrapper: { height: 100, width: "100%" },
  pizzaDetails: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginLeft: 20,
  },
  pizzaTitle: { fontSize: 16, fontWeight: "700" },
  ViewPizzaQuantity: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "30%",
  },
  moinsBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
  },
  plusBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
  },
  moinsBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  plusBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  descriptionText: { fontSize: 12, fontWeight: "400" },
  pizzaSelectSizePersonaliserView: {
    height: 50,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  smallMediumLargebtn: {
    height: 34,
    width: 117,
    backgroundColor: "#FFF8EF",
    marginLeft: 20,
    borderRadius: 22,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 5,
    paddingRight: 5,
  },
  smlText: { fontSize: 14, fontWeight: "700" },
  sizeSelector: {
    height: 37,
    width: 37,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    borderColor: "#FBDEB9",
    borderStyle: "solid",
    borderWidth: 1,
  },
  personaliserBtn: {
    height: 27,
    width: 94,
    backgroundColor: "#FFF8EF",
    marginRight: 25,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  personaliserText: { fontSize: 11, fontWeight: "700" },
  priceView: {
    height: 60,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  priceText: { fontWeight: "700", fontSize: 24, marginLeft: 25 },
  commanderBtn: {
    height: 48,
    width: 202,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  commanderText: { fontSize: 20, fontWeight: "700", lineHeight: 24 },
});
export default Facture;
