import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
// import SVGImg from "./../assets/pizza.svg";
import { getpizzaImage } from "../../utils";

interface props {
  pizzaName: string;
}

const DefaultPizza = ({ pizzaName }: props) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{ height: "100%", width: "100%", resizeMode: "contain" }}
          source={getpizzaImage(pizzaName)}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  pizzaWrapper: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
  },
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    resizeMode: "contain",
  },
});
export default DefaultPizza;
