

import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  
  View,

  Image
} from "react-native";



const PizzaComposition  = () => {

    return (
        <View style={styles.viewImageTopping}>
          <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../../assets/pizzaTopping.png")}
          />
        </View>
    )
}
const styles = StyleSheet.create({
  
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