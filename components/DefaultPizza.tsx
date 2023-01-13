import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
// import SVGImg from "./../assets/pizza.svg";
import { themeColors } from "../utils/Theme/Colors";

const DefaultPizza = ({ modalhidden }: any) => {
  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
      <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../assets/pizza-model.png")}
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
