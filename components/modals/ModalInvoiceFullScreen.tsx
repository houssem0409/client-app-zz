import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "./../Buttons/AppText";
import FactureCardItem from "./../card/FactureCardItem";
import Pizza from "../../utils/interfaces/Pizza";
import QRCode from "react-native-qrcode-svg";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import getInvoiceHtml from "../../utils/getInvoiceHtml";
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

const ModalInvoiceFullScreen = ({ order, setModalHidden }: any) => {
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
    <View
      testID="ModalbackgroundTouch-edit-address-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View testID="close-btn-test-id" style={{ alignSelf: "flex-end" }}>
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
            marginHorizontal: 20,
            marginTop: 25,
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
                {order?.order?.Orderline?.product.length > 0
                  ? order?.order?.Orderline?.product?.map(
                      (pizza: Pizza, index) => (
                        <View testID="container-product-test-id" key={index}>
                          <FactureCardItem pizza={pizza} />
                        </View>
                      )
                    )
                  : null}
              </View>
              {order?.order?.Orderline?.extras.length > 0 ? (
                <View style={{ paddingVertical: 10 }}>
                  <View
                    style={{
                      width: "80%",
                      alignSelf: "center",
                      height: 1.5,
                      backgroundColor: "#e6e6e6",
                    }}
                  />
                  <AppText>Extra :</AppText>
                </View>
              ) : (
                <></>
              )}
              <View></View>
              <View testID="container-products-test-id">
                {order?.order?.Orderline?.extras.length > 0
                  ? order?.order?.Orderline?.extras?.map(
                      (extra: any, index) => (
                        <View
                          key={index}
                          style={{
                            flexDirection: "row",
                            width: "100%",
                            justifyContent: "space-between",
                            paddingLeft: 5,
                          }}
                          testID="container-product-test-id"
                        >
                          <View>
                            <AppText fontWeight={400} fontSize={16}>
                              {extra?.quantity} X {extra?.name}
                            </AppText>
                          </View>
                          <View
                            style={{
                              flexDirection: "row",
                              justifyContent: "flex-end",
                              paddingRight: 20,
                            }}
                          >
                            <View
                              style={{
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <AppText fontSize={16} fontWeight={600}>
                                {extra?.price?.toFixed(3).split(".")[0]}
                                <AppText fontSize={12} fontWeight={500}>
                                  ,
                                  {extra?.price
                                    ?.toFixed(3)
                                    .split(".")[1]
                                    .substring(0, 3)}{" "}
                                </AppText>
                              </AppText>
                            </View>
                            <AppText
                              fontSize={10}
                              fontWeight={600}
                              style={{ alignSelf: "flex-start" }}
                            >
                              DT
                            </AppText>
                          </View>
                        </View>
                      )
                    )
                  : null}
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
                <View
                  style={{ flexDirection: "row", justifyContent: "flex-end" }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <AppText fontSize={16} fontWeight={600}>
                      {
                        order?.order?.Order?.deliveryFees
                          .toFixed(3)
                          .split(".")[0]
                      }
                      <AppText fontSize={12} fontWeight={500}>
                        ,
                        {order?.order?.Order?.deliveryFees
                          .toFixed(3)
                          .split(".")[1]
                          .substring(0, 3)}{" "}
                      </AppText>
                    </AppText>
                  </View>
                  <AppText
                    fontSize={10}
                    fontWeight={600}
                    style={{ alignSelf: "flex-start" }}
                  >
                    DT
                  </AppText>
                </View>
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
          <AppText fontSize={18} fontWeight={600}>
            Total
          </AppText>

          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AppText fontSize={16} fontWeight={600}>
                {order?.order?.Order?.totalCost.toFixed(3).split(".")[0]}
                <AppText fontSize={12} fontWeight={500}>
                  ,
                  {order?.order?.Order?.totalCost
                    .toFixed(3)
                    .split(".")[1]
                    .substring(0, 3)}{" "}
                </AppText>
              </AppText>
            </View>
            <AppText
              fontSize={10}
              fontWeight={600}
              style={{ alignSelf: "flex-start" }}
            >
              DT
            </AppText>
          </View>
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
    width: "100%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "100%",
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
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
export default ModalInvoiceFullScreen;
