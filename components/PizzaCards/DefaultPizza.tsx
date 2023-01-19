import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,

  Image,
} from "react-native";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
// import SVGImg from "./../assets/pizza.svg";

const DefaultPizza = ({ modalhidden }: any) => {
  const { colors, setSellingType, sellingType , selectedTab , setSelectedTab} = React.useContext(
    TodoContext
  ) as TodoContextType;

  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
      <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../../assets/pizza-model.png")}
          />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  pizzaWrapper: {
    width: "90%",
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
