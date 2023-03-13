import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { getpizzaImage } from "../../utils";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
// import SVGImg from "./../assets/pizza.svg";

interface props {
  selectedPizza : Pizza
}

const PizzaDetailImage = ({ selectedPizza }: props) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;


  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{ height: "100%", width: "100%", resizeMode: "contain" }}
          source={getpizzaImage(selectedPizza?.name)}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  pizzaWrapper: {
    width: "90%",
    justifyContent: "center",
    alignSelf: "center",
  },
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
});
export default PizzaDetailImage;
