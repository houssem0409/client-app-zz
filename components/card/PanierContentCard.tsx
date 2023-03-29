import { ScrollView, View, StyleSheet } from "react-native";
import { Product } from "../../utils/mock/PizzaClientDataList";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

import { totalPrice, totalPricePickup } from "../../utils";
import PanierItem from "./PanierItem";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import React from "react";

const PanierContentCard = ({ ProductListState, deliveryDistance }: any) => {
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  return (
    <View style={{ height: "100%" }}>
      <ScrollView
        testID="items-wrapper-id"
        showsVerticalScrollIndicator={false}
        style={{ height: "18%" }}
      >
        {ProductListState.length ? (
          ProductListState.map((prod: Product, index: any) => (
            <View key={index} testID="item-test">
              <PanierItem prod={prod} />
            </View>
          ))
        ) : (
          <></>
        )}
      </ScrollView>
      {sellingType == "delivery" ? (
        <View style={styles.deliveryView} testID="delivery-test-id">
          <AppText
            fontSize={16}
            fontWeight={400}
            color={themeColors.validPayement}
            style={styles.deliveryText}
          >
            Delivery{" "}
          </AppText>
          <AppText
            fontSize={16}
            fontWeight={700}
            style={styles.deliveryPriceText}
            color={themeColors.validPayement}
          >
            {deliveryDistance > 7 ? 7 : 3}
            dt
          </AppText>
        </View>
      ) : (
        <></>
      )}
      <View
        style={{
          height: 0,
          width: "90%",
          backgroundColor: "#707070",
          borderRadius: 0.4,
          borderStyle: "solid",
          borderColor: "#707070",
          borderWidth: 0.5,
          alignSelf: "center",
          marginTop: 10,
        }}
      ></View>
      <View style={styles.ViewTotal}>
        <AppText fontWeight={700} fontSize={16} testID="total">
          Total
        </AppText>
        <AppText fontWeight={700} fontSize={16} testID="totalvalue">
          {sellingType == "delivery"
            ? totalPrice(ProductListState).toString().substring(0, 5)
            : totalPricePickup(ProductListState)
                .toString()
                .substring(0, 5)}{" "}
          DT
        </AppText>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },

  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  orderTitle: {
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
  },
  orderSummarytext: {
    fontSize: 22,
    fontWeight: "700",
  },
  orderidText: {
    fontSize: 14,
    fontWeight: "400",
  },
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "100%",
  },
  quantityView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "25%",
  },
  btnquantity: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
  },
  textPizzaSize: {
    fontSize: 18,
    fontWeight: "700",
  },
  textPizzaPrice: {
    fontSize: 18,
    fontWeight: "700",
  },
  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
  },
  deliveryView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 10,
    width: "80%",
    alignSelf: "center",
  },
  deliveryText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  deliveryPriceText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  ViewTotal: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 10,
    width: "80%",
    alignSelf: "center",
  },
  TotalText: {
    fontSize: 16,
    fontWeight: "400",
    color: themeColors.TextColor,
  },
  TotalTextNumber: {
    fontSize: 20,
    color: themeColors.TextColor,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 15,
    backgroundColor: " #1CC87E",
    marginRight: 20,
    marginLeft: 10,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "black",
  },
  payerLivraisonWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: themeColors.secondaryColor,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: "5%",
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  textPayer: {
    fontSize: 14,
    fontWeight: "700",
  },
  payerWalletWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: "#F6F6F6",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 5,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  Rechargebtn: {
    height: 27,
    width: 83,
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: "#707070",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "10%",
  },
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
  textnextbtn: {
    fontSize: 20,
    lineHeight: 24,
  },
});
export default PanierContentCard;
