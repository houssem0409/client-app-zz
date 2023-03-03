import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import { pizzaComposition, totalPrice, totalPriceInHeader } from "../utils";
const CardCommande = ({ onTheWay, order }: any) => {
  console.log("order",order);
  const timestamp = "2023-03-03T15:36:39.686Z";
  const date = new Date(order?.updatedAt);
  const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  console.log(formattedDate);
  return (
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
          : { backgroundColor: "white" },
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
         {formattedDate}
        </AppText>
     
      </View>
      <View style={{ width: 150 }}>
        <AppText
          testID="order-quantity-test-id"
          fontSize={18}
          fontWeight={700}
          style={styles.highSizeText}
        >
          {order?.order?.quantity} x Pizza {order?.order?.pizzaSize} cm
        </AppText>
        <AppText
          testID="order-detail-test-id"
          fontWeight={400}
          fontSize={12}
          style={styles.smallText}
        >
          {totalPriceInHeader(order?.orderLine)}
        </AppText>
        <AppText fontWeight={400} fontSize={12} style={styles.smallText}>
          N452 Rue Cote d'Azure -
        </AppText>
        <AppText fontWeight={400} fontSize={12} style={styles.smallText}>
          Sahloul 4000 -Sousse Sahloul
        </AppText>
      </View>
      <View style={styles.viewSolde}>
        <AppText fontWeight={700} fontSize={18} style={styles.highSizeText}>
          {order?.total}
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapperView: {
    display: "flex",
    flexDirection: "row",
    height: 107,
    width: "95%",
    alignSelf: "center",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: 10,
  },
  dateView: { height: "100%", justifyContent: "flex-start", marginTop: 32 , width : "25%" },
  viewSolde: { height: "100%", justifyContent: "flex-start", marginTop: 35 },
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
