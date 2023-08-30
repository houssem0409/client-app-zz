import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { useSelector } from "react-redux";
import { assets, BREAD_PADDING } from "../../config/animation";
import { getAllIngrediant } from "../../services/Ingrediant.service";
import { getUrisByTopping } from "../../utils";
import Topping from "../../utils/interfaces/Topping";
import Ingredients from "./AnimatedIngrediantsOrder/Ingredients";

const PizzaCompositionOrder = () => {
  const [listIngerediants, setListIngrediants] = useState([]);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );

  const doGetListIngrediants = () => {
    getAllIngrediant()
      .then((response) => {
        if (response.status === 500) {
          return;
        }
        if (!response?.success) {
          return;
        }
        if (response?.success) {
          setListIngrediants(response?.content?.toppings);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    doGetListIngrediants();
  }, []);

  const stateAnimationImages = useSelector((state : Storage) => state.entities.animationImagesSlice.animationImages)


useEffect(() => {
  doGetListIngrediants()
}, []);
  return (
    <View
      testID="container-details-image-test-id"
      style={styles.viewImageTopping}
    >
      <Image
        style={[{ resizeMode: "contain" }, styles.pizza]}
        source={require("./../../assets/Bread_1.png")}
      />
      {state.length > 0 ? (
        listIngerediants?.map((ingrediant, index) =>
          state?.[0]?.toppings.map(
            (ing: Topping, index: any) =>
              ing?.toppingName == ingrediant?.toppingName &&
              ing?.quantity > 0 && (
                <Ingredients
                  key={index}
                  zIndex={
                    ingrediant?.type == "cheese"
                      ? ing?.quantity
                      : ing?.type == "vegetables"
                      ? ing?.quantity + 10
                      : ing?.quantity + 20
                  }
                  assets={getUrisByTopping(stateAnimationImages , ing?.toppingName)}
                />
              )
          )
        )
      ) : (
        <></>
      )}

      {/* {state.length > 0 ? (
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

      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Onion" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.onion}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Champinion" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.champinion}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Chawarma" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.chawarma}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Scalope" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.scalope}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Scalope panée" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.pannée}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Shrimp" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.shrimp}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "moule" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.moule}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "viande hachée" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.viande}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "olive" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.olive}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Gruyère" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.Gruyère}
              />
            )
        )
      ) : (
        <></>
      )}
      {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Brie de Meaux" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.Brie}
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
                assets={assets.Blue}
              />
            )
        )
      ) : (
        <></>
      )}
        {state.length > 0 ? (
        state[0].toppings.map(
          (ing: Topping, index: any) =>
            ing.toppingName == "Tomate" &&
            ing.quantity > 0 && (
              <Ingredients
                key={index}
                zIndex={ing.quantity}
                assets={assets.tomate}
              />
            )
        )
      ) : (
        <></>
      )} */}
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
    width: "100%",
    height: "100%",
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
export default PizzaCompositionOrder;
