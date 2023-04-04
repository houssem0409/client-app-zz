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
    <View style={styles.pizzaDescription}>
      <View style={{ width: "60%", alignItems: "center" }}>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            width: "70%",
            justifyContent: "flex-start",
          }}
        >
          <AppText
            fontWeight={700}
            fontSize={10}
            style={{
              marginTop: 8,
              color: "#676767",
            }}
          >
            1.
          </AppText>
          <AppText fontWeight={700} fontSize={18}>
            Pizza {prod?.name.substring(4)}
          </AppText>
        </View>
        <View
          style={{
            width: "70%",
          }}
        >
          <AppText fontSize={12} fontWeight={400} testID="pizzaComposition">
            {pizzaCompositionData(prod)}
          </AppText>
        </View>
      </View>
      <AppText fontWeight={700} fontSize={18} testID="price-test-id">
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
  );
};

const styles = StyleSheet.create({
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "95%",
  },
  quantityView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "25%",
  },
  btnquantity: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
  },

  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
  },
});

export default PanierItem;
