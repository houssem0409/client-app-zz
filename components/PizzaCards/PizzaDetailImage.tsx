import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { API } from "../../config/baseApi";
import { getpizzaImageDetail } from "../../utils";
import Pizza from "../../utils/interfaces/Pizza";


interface props {
  selectedPizza: Pizza;
}

const PizzaDetailImage = ({ selectedPizza }: props) => {
  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{
            height: "100%",
            width: "100%",
            resizeMode: "cover",
            borderRadius: 9,
          }}
          source={{
            uri: `${API}/photo?pizza=${selectedPizza?.name}`,
          }}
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
    borderRadius: 40,
  },
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 40,
  },
});
export default PizzaDetailImage;
