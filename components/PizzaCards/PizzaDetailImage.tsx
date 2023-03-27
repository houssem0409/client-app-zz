import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { getpizzaImage, getpizzaImageDetail } from "../../utils";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
// import SVGImg from "./../assets/pizza.svg";

interface props {
  selectedPizza: Pizza;
}

const PizzaDetailImage = ({ selectedPizza }: props) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{
            height: "100%",
            width: "100%",
            resizeMode: "cover",
            borderRadius: 6,
          }}
          source={getpizzaImageDetail(selectedPizza?.name)}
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
