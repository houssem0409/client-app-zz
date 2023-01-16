

import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  
  View,

  Image
} from "react-native";



const PizzaComposition  = () => {

    return (
        <View style={styles.pizzaWrapper}>
        <View style={styles.viewImageTopping}>
          <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../../assets/pizzaTopping.png")}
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