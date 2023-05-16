import React from "react";
import { StyleSheet, View, Image } from "react-native";
// import SVGImg from "./../assets/pizza.svg";
import { getpizzaImage } from "../../utils";
import AppText from "../Buttons/AppText";

interface props {
  pizzaName: string;
}

const DefaultPizza = ({ pizzaName }: props) => {
  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        <Image
          style={{ height: "90%", width: "100%", resizeMode: "contain" }}
          source={getpizzaImage(pizzaName)}
        />
         <AppText
            fontSize={14}
            fontWeight={400}
            style={{ textAlign: "center" , height : "15%" , marginBottom : 5 }}
          >
            Pizza{" "}
            {pizzaName == "PZZ_Start"
              ? "Personaliser"
              : pizzaName.substring(4)}
          </AppText>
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
