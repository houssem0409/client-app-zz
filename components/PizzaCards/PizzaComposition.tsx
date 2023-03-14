import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { useSelector } from "react-redux";
import { assets, BREAD_PADDING, PIZZA_SIZE } from "../../config/animation";
import Topping from "../../utils/interfaces/Topping";
import Ingredients from "./AnimatedIngrediants/Ingredients";

const PizzaComposition = () => {
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );

  useEffect(() => {}, []);

  return (
    <View
      testID="container-details-image-test-id"
      style={styles.viewImageTopping}
    >
      <Image
        style={{ height: "100%", width: "100%", resizeMode: "contain" }}
        source={require("./../../assets/pizzaTopping.png")}
      />
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Munster" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.cheese}
              />
            )
        )
      ) : (
        <></>
      )}

      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Bleu d'Auvergne" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.cheese}
              />
            )
        )
      ) : (
        <></>
      )}

      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Thon" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.tuna}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Basilic" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.basilic}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Pepperoni" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.pepperoni}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Poivre" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.pepper}
              />
            )
        )
      ) : (
        <></>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  viewImageTopping: {
    height: "100%",
    width: "65%",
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
