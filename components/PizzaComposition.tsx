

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
  Image
} from "react-native";
import { themeColors } from "../utils/Theme/Colors";



const PizzaComposition  = () => {

    return (
        <View style={styles.pizzaWrapper}>
        <View style={styles.viewImageTopping}>
          <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../assets/pizzaTopping.png")}
          />
        </View>
      </View>
    )
}
const styles = StyleSheet.create({
    pizzaWrapper: {
        width: "100%",
        height: "20%",
        justifyContent: "flex-end",
      },
      viewImageTopping: {
        height: "90%",
        width: "60%",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        resizeMode: "contain",
      },
  });
  export default PizzaComposition;