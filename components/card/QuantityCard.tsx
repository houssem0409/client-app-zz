import { View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";

import { useSelector, useStore } from "react-redux";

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
      <AppButton
        disabled={myQuantity == 1 ? true : false}
        testID="Quantity-card-minus-btn-test-id"
        onPress={() => minusPress()}
        title={"-"}
        color={themeColors.primaryGray}
        textColor={themeColors.TextColor}
        fontSize={18}
        fontWeigth={700}
        style={[
          sellingType == "delivery"
            ? { backgroundColor: themeColors.yellowGold }
            : { backgroundColor: themeColors.yellowGold },
          styles.moinsBtn,
        ]}
        width="49%"
      />
      <AppText
        fontSize={18}
        fontWeight={700}
        style={{ marginHorizontal: "30%" }}
      >
        {myQuantity}
      </AppText>
      <AppButton
        testID="Quantity-card-maximus-btn-test-id"
        onPress={() => plusPress()}
        title={"+"}
        color={themeColors.primaryColor}
        textColor={themeColors.TextColor}
        fontSize={18}
        fontWeigth={700}
        style={[
          sellingType == "delivery"
            ? { backgroundColor: themeColors.yellowGold }
            : { backgroundColor: themeColors.yellowGold },
          styles.moinsBtn,
        ]}
        width="49%"
      />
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
  number: {
    height: 50,
    width: 80,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  moinsBtn: {
    height: WINDOW_HEIGHT * 0.04,
    width: WINDOW_HEIGHT * 0.04,
    borderRadius: (10 * WINDOW_HEIGHT) / 600,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default QuantityCard;
