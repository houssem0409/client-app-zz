import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { useSelector } from "react-redux";
import { BREAD_PADDING } from "../../config/animation";
import { getAllIngrediant } from "../../services/Ingrediant.service";
import { getUrisByTopping } from "../../utils";
import Topping from "../../utils/interfaces/Topping";
import Ingredients from "./AnimatedIngrediantsOrder/Ingredients";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";

const PizzaCompositionOrder = () => {
  const [listIngerediants, setListIngrediants] = useState([]);
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );


  
  const doGetListIngrediants = async () => {
    const country = await  getFromSecureStorage("country")
    getAllIngrediant(country)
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

  const stateAnimationImages = useSelector(
    (state: Storage) => state?.entities?.animationImagesSlice?.animationImages
  );

  useEffect(() => {
    doGetListIngrediants();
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
        listIngerediants?.map((ingrediant) =>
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
                  assets={getUrisByTopping(
                    stateAnimationImages,
                    ing?.toppingName
                  )}
                />
              )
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
