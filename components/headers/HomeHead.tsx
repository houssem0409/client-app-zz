import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import IconPencil from "react-native-vector-icons/Feather";
import IconBox from "react-native-vector-icons/Octicons";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
// import SVGimage from "./../../assets/delivery.svg"
const HomeHead = ({ setModelHiddenAddress, modelHiddenAddress }: any) => {
  const { setSellingType, sellingType } = React.useContext(
    TodoContext
  ) as TodoContextType;

  const ToggleSellingMode = () => {
    if (sellingType == "delivery") {
      setSellingType( "pickup" );
    } else {
      setSellingType( "delivery" );
    }
  };
  return (
    <View style={[ sellingType == "delivery" ? {     backgroundColor: themeColors.secondaryColor } : {backgroundColor : themeColors.secondaryViolet} , styles.container]}>
      <View style={styles.wrapperView}>
        <View
          style={[
            sellingType == "delivery" && {
              backgroundColor: themeColors.primaryColor,
            },
            styles.pizzaView,
          ]}
        >
          <Pressable onPress={() => ToggleSellingMode()}>
            <Image
              style={{ height: "100%", width: "100%", resizeMode: "contain" }}
              source={require("./../../assets/pizza-img.png")}
            />
          </Pressable>
        </View>
        <View
          style={[
            sellingType == "pickup" && {
              backgroundColor: themeColors.primaryViolet,
            },
            styles.pizzaView,
          ]}
        >
          <Pressable onPress={() => ToggleSellingMode()}>
            <IconBox name="inbox" size={22} style={{ alignSelf: "center" }} />
          </Pressable>
        </View>
      </View>
      <View style={styles.addressView}>
        <View style={styles.verticaleLine}></View>
        <View style={styles.textView}>
          <AppText fontSize={10} fontWeight={700} style={styles.title}>
            Delivery
          </AppText>
          <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
            N452 Rue Cote d'Azure Sahloul 4000 Sousse Sahloul
          </AppText>
          {/* <Text style={styles.paragraphe}>
            N452 Rue Cote d'Azure Sahloul 4000 Sousse Sahloul
          </Text> */}
        </View>
      </View>
      <View style={styles.editView}>
        <Pressable
          style={styles.pencilView}
          onPress={() => setModelHiddenAddress(true)}
        >
          <IconPencil name="edit-3" size={22} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
  },
  wrapperView: {
    backgroundColor: "#EEEEEE",
    display: "flex",
    flexDirection: "row",
    width: 84,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
  },
  addressView: {
    height: "80%",
    width: "45%",
    display: "flex",
    flexDirection: "row",
    alignSelf: "center",
  },
  editView: {
    display: "flex",
    flexDirection: "row",
    width: "20%",
    justifyContent: "space-evenly",
  },
  Logo: {
    alignSelf: "center",
    height: 32,
    width: 32,
    resizeMode: "contain",
  },
  pizzaView: {
    height: 40,
    width: 40,
    justifyContent: "center",
    borderRadius: 50,
    display: "flex",
    alignSelf: "flex-start",
    padding: 3,
  },
  BoxView: {
    justifyContent: "center",
    marginRight: 4,
  },
  verticaleLine: {
    height: "100%",
    width: 1,
    backgroundColor: "#909090",
  },
  title: {
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 16,
    fontStyle: "normal",
    color: "black",
  },
  paragraphe: {
    fontSize: 10,
    fontWeight: "400",
  },
  textView: {
    justifyContent: "center",
    alignSelf: "flex-end",
    marginLeft: 10,
  },
  pencilView: {
    alignSelf: "center",
  },
});
export default HomeHead;
