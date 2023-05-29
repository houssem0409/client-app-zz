import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import { OnepizzaZZPriceCaluculate, pizzaCompositionData } from "../utils";
import { useStore } from "react-redux";

import { Store } from "redux";
import { NavigationContext } from "@react-navigation/native";
import Pizza from "../utils/interfaces/Pizza";
import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import IconStore from "react-native-vector-icons/MaterialCommunityIcons";
import IconDelivery from "react-native-vector-icons/MaterialIcons";
import ModalResetIngrediants from "./modals/ModalResetIngrediants";
import Facture from "./Facture";
import ModalInvoice from "./modals/ModalInvoice";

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

const CardCommandeDetails = ({ onTheWay, orderr }: any) => {
  const date = new Date(orderr?.updatedAt);
  const navigation: any = React.useContext(NavigationContext);
  const [showModalInvoice, setShowModalInvoice] = useState(false);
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
  const order = { order: { Order: orderr, Orderline: orderr.orderLine[0] } };

  const showModalInvoiceAction = () => {
    setShowModalInvoice(true);
  };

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
      navigation.navigate("AcceptedScreen", {
        params: { fromWhere: "Commandes" },
      });
    }
  };

  const remainingSeconds = orderr?.estimatedDeliverytime % 60;
  return (
    <View>
      <Pressable
        testID="container"
        style={[styles.wrapperViewContain]}
        onPress={() => trackOrder()}
      >
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            shadowColor: "rgba(0, 0, 0, 0.2)",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 1,
            shadowRadius: 16,

            elevation: 6,
            borderTopRightRadius: 9,
            borderBottomRightRadius: 9,
          }}
        >
          <View
            style={[
              orderr.Status.toLocaleUpperCase() ==
              OrderStatus.NOTASSIGNED.toLocaleUpperCase()
                ? { backgroundColor: "#FFEAC0" }
                : { backgroundColor: "#A5CEB5" },
              {
                flex: 1,
                borderBottomLeftRadius: 9,
                borderTopLeftRadius: 9,
                justifyContent: "flex-start",
                alignItems: "center",
                paddingTop: 10,
              },
            ]}
          >
            <View>
              <AppText
                fontSize={16}
                fontWeight={600}
                style={{ lineHeight: 24 }}
                color="black"
              >
                {dayNum?.length < 2 ? "0" + dayNum : dayNum}
              </AppText>
            </View>
            <View>
              <AppText
                fontSize={16}
                fontWeight={600}
                style={{ lineHeight: 24 }}
              >
                {monthName?.substring(0, 3)}
              </AppText>
            </View>
            <View>
              {orderr.OrderType == "delivery" ? (
                <IconDelivery name="delivery-dining" size={28} />
              ) : (
                <IconStore name="store" size={28} />
              )}
            </View>
          </View>
          <View
            style={{
              flex: 5,
              backgroundColor: "#fff",
              borderTopRightRadius: 9,
              borderBottomRightRadius: 9,
              padding: 5,
            }}
          >
            {orderr?.orderLine[0]?.product.map((prod: Pizza, index: any) => {
              if (index < 3) {
                return (
                  <View
                    key={index}
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      paddingHorizontal: 5,
                    }}
                  >
                    <View>
                      {prod?.name.substring(4) == "Start" ? (
                        <AppText
                          testID="order-quantity-test-id"
                          fontSize={14}
                          fontWeight={400}
                          style={styles.highSizeText}
                        >
                          {prod?.quantity} x Pizza Personaliser {prod?.size}
                        </AppText>
                      ) : (
                        <AppText
                          testID="order-quantity-test-id"
                          fontSize={14}
                          fontWeight={400}
                          style={styles.highSizeText}
                        >
                          {prod?.quantity} x Pizza {prod?.name.substring(4)}{" "}
                          {prod?.size}
                        </AppText>
                      )}
                    </View>
                    <View style={{}}>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "center",
                        }}
                      >
                        <View
                          style={{
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <AppText fontSize={16} fontWeight={600}>
                            {OnepizzaZZPriceCaluculate(prod).split(".")[0]}
                            <AppText fontSize={12} fontWeight={500}>
                              ,
                              {OnepizzaZZPriceCaluculate(prod)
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
                      {/* <AppText fontSize={16} fontWeight={600}>
                        {OnepizzaZZPriceCaluculate(prod)}
                      </AppText> */}
                    </View>
                  </View>
                );
              } else {
                return null;
              }
            })}
            <View
              style={{
                justifyContent: "space-between",
                flexDirection: "row",
                paddingHorizontal: 5,
              }}
            >
              <Pressable style={{}} onPress={() => showModalInvoiceAction()}>
                <AppText
                  fontSize={12}
                  fontWeight={400}
                  color="#1D9BF0"
                  style={{ textDecorationLine: "underline" }}
                >
                  voir facture
                  {/* {orderr?.orderLine[0]?.product.length > 3
                    ? `${
                        orderr?.orderLine[0]?.product.length - 3
                      } autres commndes`
                    : "voir details"} */}
                </AppText>
              </Pressable>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <AppText fontSize={16} fontWeight={600}>
                    Totale: {orderr?.totalCost.toFixed(3).split(".")[0]}
                    <AppText fontSize={12} fontWeight={500}>
                      ,
                      {orderr?.totalCost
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
              {/* <AppText style={{ textAlign: "right" }}>
                Totale: {orderr?.totalCost.toFixed(3)}
              </AppText> */}
            </View>
            <View
              style={{
                width: "95%",
                alignSelf: "center",
                borderWidth: 0.6,
                borderColor: "gray",
              }}
            />
            <View style={{ paddingHorizontal: 10 }}>
              <AppText fontSize={10} fontWeight={600}>
                {orderr?.Client.address.name}
              </AppText>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <AppText fontSize={10} fontWeight={400}>
                  {orderr?.Status}
                </AppText>
                <AppText fontSize={10} fontWeight={600}>
                  N°{orderr?.orderNumber}
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={showModalInvoice}
          transparent={true}
          animationType="fade"
        >
          <ModalInvoice order={order} setModalHidden={setShowModalInvoice} />
        </Modal>
      </View>
    </View>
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
    width: "15%",
  },
  viewSolde: {
    height: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 35,
    width: "25%",
  },
  highSizeText: {},
  smallText: {},
});
export default CardCommandeDetails;
