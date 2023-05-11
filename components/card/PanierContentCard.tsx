import { ScrollView, View, StyleSheet } from "react-native";
import { Product } from "../../utils/mock/PizzaClientDataList";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

import { totalPrice, totalPricePickup } from "../../utils";
import PanierItem from "./PanierItem";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import React from "react";
import Pizza from "../../utils/interfaces/Pizza";

interface props {
  ProductListState: Pizza[];
  deliveryDistance: number;
}

const PanierContentCard = ({ ProductListState, deliveryDistance }: props) => {
  const { sellingType } = React.useContext(TodoContext) as TodoContextType;

  return (
    <View
      style={{ height: "100%", width : "100%", justifyContent: "center", alignItems: "center" }}
    >
      <ScrollView
        testID="items-wrapper-id"
        showsVerticalScrollIndicator={false}
        style={{ height: "18%" }}
      >
        {ProductListState.length ? (
          ProductListState?.map((prod: Pizza, index: any) => (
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
          width: "100%",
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
            ? totalPrice(ProductListState) + (deliveryDistance > 7 ? 7.000 : 3.000)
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
  deliveryView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    width: "85%",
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
    paddingHorizontal: 10,
    paddingTop: 10,
    width: "90%",
    alignSelf: "center",
  },
  TotalText: {
    fontSize: 16,
    fontWeight: "400",
    color: themeColors.TextColor,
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
});
export default PanierContentCard;
