import React from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import FactureCardItem from "./card/FactureCardItem";
import Pizza from "../utils/interfaces/Pizza";
import QRCode from "react-native-qrcode-svg";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import getInvoiceHtml from "../utils/getInvoiceHtml";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";
import * as Print from "expo-print";
import CloseIcon from "react-native-vector-icons/AntDesign";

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
      OrderType: string;
      estimatedDeliverytime: number;
    };
    OrderType: string;
    estimatedDeliverytime: number;
  };
}
interface props {
  order: COrder;
  setModalHidden: (args: boolean) => void;
}

const Facture = ({ order, setModalHidden }: any) => {
  const printToFile = async () => {
    const { uri } = await Print.printToFileAsync({
      html: getInvoiceHtml(
        order?.order?.Orderline?.product,
        order?.order?.Order?.deliveryFees,
        order?.order?.Order?.totalCost,
        order?.order?.Order?.orderNumber,
        order?.order?.Order?.id
      ),
    });

    const pdfName = `${uri.slice(0, uri.lastIndexOf("/") + 1)}invoice_${
      order?.order?.orderNumber
    }.pdf`;

    await FileSystem.moveAsync({
      from: uri,
      to: pdfName,
    });

    await shareAsync(pdfName, { UTI: ".pdf", mimeType: "application/pdf" });
  };
  return (
    <View style={[styles.container]}>
      <View testID="close-btn-test-id" style={{ alignSelf: "flex-end" , padding : 5 }}>
        <Pressable onPress={() => setModalHidden(false)}>
          <CloseIcon name="close" size={22} />
        </Pressable>
      </View>
      <View
        testID="facture-head-test-id"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 25,
          paddingHorizontal : 10 

        }}
      >
        <AppText
          fontSize={22}
          fontWeight={600}
          style={{ fontSize: 22, fontWeight: "700" }}
        >
          Facture n°{order?.order?.Order.orderNumber}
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
          <Pressable onPress={() => printToFile()}>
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
                {order?.order?.Order?.deliveryFees}.000
              </AppText>
            </View>
          </View>
        </ScrollView>
        {/* <View
          style={{
            height: "0%",
            width: "90%",
            borderWidth: 1,
            borderColor: "#e2e2e2",
            borderStyle: "solid",
            alignSelf: "center",
          }}
        ></View> */}
      </View>
      <View style={{ backgroundColor: "#FAFAFA", flex: 1 }}>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 20,
            marginTop: 10,
          }}
        >
          <AppText fontSize={18} fontWeight={600}>
            Total
          </AppText>
          <AppText testID="total-test-id" fontSize={18} fontWeight={600}>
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
          <QRCode
            value={`${order?.order?.Order?.id}`}
            size={WINDOW_HEIGHT * 0.22}
            color="black"
            ecl="L"
            backgroundColor={themeColors.whiteColor}
          />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "35%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "85%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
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
});
export default Facture;
