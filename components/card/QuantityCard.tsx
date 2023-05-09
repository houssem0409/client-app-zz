import { View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";

import { useSelector, useStore } from "react-redux";
import MinusImg from "./../../assets/MinusIconCheese.svg";
import PlusImg from "./../../assets/PlusIconCheese.svg";
import { Store } from "redux";
import { useEffect } from "react";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
interface props {
  setMyQuantity: (arg: number) => void;
  sellingType: string;
  myQuantity: number;
}
const QuantityCard = ({ setMyQuantity, myQuantity, sellingType }: props) => {
  const store = useStore() as Store;

  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );

  const minusPress = () => {
    try {
      const newQuantity = myQuantity - 1;
      setMyQuantity(newQuantity);
      store.dispatch({
        type: "basketSlice/updateProductQuantityDecrease",
        payload: { newQuantity: newQuantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  const plusPress = () => {
    try {
      const newQuantity = myQuantity + 1;
      setMyQuantity(newQuantity);

      store.dispatch({
        type: "basketSlice/updateProductQuantityIncrease",
        payload: { newQuantity: newQuantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  useEffect(() => {
    if (state.length > 0) {
      setMyQuantity(state[0].quantity);
    }
  }, []);
  return (
    <View testID="Quantity-card-container-test-id" style={styles.number}>
      <MinusImg
        disabled={myQuantity == 1 ? true : false}
        testID="Quantity-card-minus-btn-test-id"
        onPress={() => minusPress()}
      />
      <AppText
        fontSize={28}
        fontWeight={600}
        style={{ marginHorizontal: 15, lineHeight: 58, textAlign: "center" }}
      >
        {myQuantity}
      </AppText>
      <PlusImg onPress={() => plusPress()} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "30%",
  },
  number: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  moinsBtn: {
    height: 28,
    width: 28,
    borderRadius: 500,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default QuantityCard;
