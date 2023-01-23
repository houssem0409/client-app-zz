import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import IconPencil from "react-native-vector-icons/Feather";
import IconBox from "react-native-vector-icons/Octicons";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import Toggle from "react-native-toggle-element";
import IconDeliveryMode from "react-native-vector-icons/FontAwesome5";
import { NavigationContext } from "@react-navigation/native";

// import SVGimage from "./../../assets/delivery.svg"
const HomeHead = ({ setModelHiddenAddress, modelHiddenAddress }: any) => {
  const navigation: any = React.useContext(NavigationContext);

  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;

  useEffect(() => {
    if (toggleValue) {
      setSellingType("pickup");
    } else {
      setSellingType("delivery");
    }
  }, [toggleValue]);
  return (
    <View
      style={[
        sellingType == "delivery"
          ? { backgroundColor: themeColors.secondaryColor }
          : { backgroundColor: themeColors.secondaryViolet },
        styles.container,
      ]}
    >
      <View style={styles.wrapperView}>
        <Toggle
          value={toggleValue}
          onPress={(newState: any) => {
            setToggleValue(newState);
            newState
              ? navigation.navigate("PizzaStore")
              : navigation.navigate("Home");
          }}
          trackBar={{
            width: 80,
            height: 40,
            radius: 25,
            activeBackgroundColor: themeColors.ToggleGreyColor,
            inActiveBackgroundColor: themeColors.ToggleGreyColor,
          }}
          thumbButton={{
            width: 40,
            height: 40,
            radius: 30,
            activeBackgroundColor: themeColors.primaryViolet,
            inActiveBackgroundColor: themeColors.primaryColor,
          }}
          leftComponent={<IconDeliveryMode name="pizza-slice" size={18} />}
          rightComponent={
            <IconBox name="inbox" size={22} style={{ alignSelf: "center" }} />
          }
        />

      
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

  pizzaView: {
    height: 40,
    width: 40,
    justifyContent: "center",
    borderRadius: 50,
    display: "flex",
    alignSelf: "flex-start",
    padding: 3,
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
    alignSelf: "center",
    marginLeft: 10,
  },
  pencilView: {
    alignSelf: "center",
  },
});
export default HomeHead;
