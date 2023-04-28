import { View, StyleSheet } from "react-native";
import { OnepizzaZZPriceCaluculate, pizzaCompositionData } from "../../utils";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";
import { useStore } from "react-redux";

import { Store } from "redux";
import { useEffect, useState } from "react";
import Pizza from "../../utils/interfaces/Pizza";

interface CProd {
  prod: Pizza;
}

const PanierItem = ({ prod }: CProd) => {
  const [productQuantity, setProductQuantity] = useState<number>();

  const store = useStore() as Store;

  const doDecreaseQuantity = () => {
    try {
      const quantity = productQuantity - 1;
      setProductQuantity((productQuantity) => productQuantity - 1);
      store.dispatch({
        type: "orderSlice/updatePizzaQuantityDecrease",
        payload: { productToFind: prod, newQuantity: quantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const doIncreaseQuantity = () => {
    try {
      const quantity = productQuantity + 1;
      setProductQuantity((productQuantity) => productQuantity + 1);
      store.dispatch({
        type: "orderSlice/updatePizzaQuantityIncrease",
        payload: { productToFind: prod, newQuantity: quantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  useEffect(() => {
    setProductQuantity(prod.quantity);
  }, []);

  return (
    <View>
      <View style={styles.pizzaDescription}>
        <View style={{ width: "60%", alignItems: "center" }}>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              width: "80%",
              justifyContent: "flex-start",
            }}
          >
            {prod?.name.substring(4) == "Custum" ? (
                 <AppText fontWeight={700} fontSize={18}>
                 Pizza Personaliser
               </AppText>
   
            ):
            (
              <AppText fontWeight={700} fontSize={18}>
              Pizza {prod?.name.substring(4)}
            </AppText>

              
            )}
           
          </View>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              width: "80%",
              justifyContent: "flex-start",
              marginTop : 5
            }}
          >
            <AppText fontWeight={400} fontSize={16}>
              Taille: {prod?.size}
            </AppText>
          </View>
        </View>

        <View style={{ display: "flex", width: "35%" }}>
          <AppText
            style={{
              textAlign: "right",
              marginRight: 20,
            }}
            fontWeight={700}
            fontSize={18}
            testID="price-test-id"
          >
            {OnepizzaZZPriceCaluculate(prod)} DT
          </AppText>
          <View style={styles.quantityView}>
            <AppButton
              title="-"
              fontWeigth={700}
              fontSize={18}
              style={styles.btnquantity}
              onPress={() => doDecreaseQuantity()}
            />
            <AppText
              testID="quantity-test-id"
              fontWeight={700}
              fontSize={18}
              style={styles.pizzaQuatityText}
            >
              {prod.quantity}
            </AppText>
            <AppButton
              title="+"
              fontWeigth={700}
              fontSize={18}
              style={styles.btnquantity}
              onPress={() => doIncreaseQuantity()}
            />
          </View>
        </View>
      </View>
      <View
        style={{
          width: "85%",
          alignSelf: "center",
        }}
      >
        <AppText fontSize={12} fontWeight={400} testID="pizzaComposition">
          {pizzaCompositionData(prod)}
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "100%",
    alignSelf: "center",
  },
  quantityView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
    marginVertical : 5

  },
  btnquantity: {
    height: 30,
    width: 30,
    backgroundColor: "#F6F2DD",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
  },

  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
  },
});

export default PanierItem;
