import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { log } from "react-native-reanimated";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
// import SVGImg from "./../assets/pizza.svg";
import { getpizzaImage } from "../../utils";
const DefaultPizza = ({ modalhidden, pizzaName , selectedPizza}: any) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  console.log(pizzaName);


  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{ height: "100%", width: "100%", resizeMode: "contain" }}
          source={getpizzaImage(pizzaName)}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  pizzaWrapper: {
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
  },
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    resizeMode: "contain",
  },
});
export default DefaultPizza;
