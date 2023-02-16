import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { useSelector } from "react-redux";
import { assets, BREAD_PADDING, PIZZA_SIZE } from "../../config/animation";
import Ingredients from "./AnimatedIngrediants/Ingredients";

const PizzaComposition = () => {
  const state = useSelector((state: any) => state.entities.basketSlice.product);

  return (
    <View
      testID="container-details-image-test-id"
      style={styles.viewImageTopping}
    >
      <Image
        style={{ height: "100%", width: "100%", resizeMode: "contain" }}
        source={require("./../../assets/pizzaTopping.png")}
      />

      {/* {state.map(
        (ing, index) =>
          ing.name.name == "Munster" &&
          ing.quantity > 0 && (
            <Ingredients
              key={index}
              zIndex={ing.quantity}
              assets={assets.cheese}
            />
          )
      )}
      {state.map(
        (ing, index) =>
          ing.name.name == "Bleu d'Auvergne" &&
          ing.quantity > 0 && (
            <Ingredients
              key={index}
              zIndex={ing.quantity}
              assets={assets.cheese}
            />
          )
      )} */}
    </View>
  );
};
const styles = StyleSheet.create({
  viewImageTopping: {
    height: "90%",
    width: "60%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    resizeMode: "contain",
  },
  container: {
    padding: 32,
    flex: 1,
    alignItems: "center",
  },
  pizza: {
    width: PIZZA_SIZE,
    height: PIZZA_SIZE,
  },
  plate: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  bread: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
    top: BREAD_PADDING,
    left: BREAD_PADDING,
    right: BREAD_PADDING,
    bottom: BREAD_PADDING,
  },
});
export default PizzaComposition;
