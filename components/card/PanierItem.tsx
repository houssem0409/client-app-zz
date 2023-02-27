import { View, StyleSheet } from "react-native";
import {
  OnepizzaPriceCaluculate,
  OnepizzaZZPriceCaluculate,
  pizzaComposition,
  pizzaCompositionData,
} from "../../utils";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { useEffect, useState } from "react";

const PanierItem = ({ prod }: any) => {
  const [productQuantity, setProductQuantity] = useState<number>();

  const store = useStore() as Store;

  const doDecreaseQuantity = () => {
    try {
      const quantity = productQuantity - 1;
      setProductQuantity((productQuantity) => productQuantity - 1);
      store.dispatch({
        type: "orderSlice/updatePizzaQuantityDecrease",
        payload: { productId: prod.id, newQuantity: quantity },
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
        payload: { productId: prod.id, newQuantity: quantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  useEffect(() => {
    setProductQuantity(prod.quantity);
  }, []);
  console.log("prod ======> ", prod);

  return (
    <View style={styles.pizzaDescription}>
      <View style={{ width: "60%" }}>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            width: "70%",
            justifyContent: "center",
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
            Pizza 28 cm
          </AppText>
        </View>
        <View
          style={{
            marginLeft: 10,
            width: "70%",
            justifyContent: "center",
          }}
        >
          <AppText
            fontSize={12}
            fontWeight={400}
            style={{
              width: "100%",
              alignSelf: "flex-start",
              marginLeft: 15,
            }}
            testID="pizzaComposition"
          >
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
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },

  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  orderTitle: {
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
  },
  orderSummarytext: {
    fontSize: 22,
    fontWeight: "700",
  },
  orderidText: {
    fontSize: 14,
    fontWeight: "400",
  },
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "100%",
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
  textPizzaSize: {
    fontSize: 18,
    fontWeight: "700",
  },
  textPizzaPrice: {
    fontSize: 18,
    fontWeight: "700",
  },
  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
  },
  deliveryView: {
    display: "flex",
    flexDirection: "row",
    width: "75%",
    justifyContent: "space-between",
    paddingLeft: 15,
    paddingRight: 50,
    paddingTop: 8,
  },
  deliveryText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  deliveryPriceText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  ViewTotal: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  TotalText: {
    fontSize: 16,
    fontWeight: "400",
    color: themeColors.TextColor,
  },
  TotalTextNumber: {
    fontSize: 20,
    color: themeColors.TextColor,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 15,
    backgroundColor: " #1CC87E",
    marginRight: 20,
    marginLeft: 10,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "black",
  },
  payerLivraisonWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: themeColors.secondaryColor,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: "5%",
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  textPayer: {
    fontSize: 14,
    fontWeight: "700",
  },
  payerWalletWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: "#F6F6F6",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 5,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  Rechargebtn: {
    height: 27,
    width: 83,
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: "#707070",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "10%",
  },
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
  textnextbtn: {
    fontSize: 20,
    lineHeight: 24,
  },
});

export default PanierItem;
