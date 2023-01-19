import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Image, Pressable } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

import PizzaIcon from "react-native-vector-icons/FontAwesome5";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";

// import SVGimage from "./../../assets/delivery.svg"
const Footer = () => {
  const navigation: any = React.useContext(NavigationContext);
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;

  useEffect(() => {

    if (selectedTab == "commander") {
      navigation.navigate("tabnav");
    }
    if (selectedTab == "panier") {
      navigation.navigate("RootPanierCycle");
    }
    if (selectedTab == "compte") {
        navigation.navigate("Root");
      }
  }, [ selectedTab]);

  return (
    <View style={styles.container}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-end",
          height: "100%",
        }}
      >
        <Pressable
          style={[
            selectedTab == "commander"
              ? { backgroundColor: themeColors.secondaryColor }
              : { backgroundColor: "#fff" },
            {
              flex: 1,
              height: "75%",
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-evenly",
            },
          ]}
          onPress={() => {
            setSelectedTab((current : string) => "commander");
          }}
        >
          <View>
            <PizzaIcon name="pizza-slice" color="black" size={22} />
          </View>
          <View>
            <AppText fontSize={10} fontWeight={700}>
              Commander
            </AppText>
          </View>
        </Pressable>
        <Pressable
          style={[
            selectedTab == "panier"
              ? { backgroundColor: themeColors.secondaryColor }
              : { backgroundColor: "#fff" },
            {
              flex: 1,
              height: "75%",
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-evenly",
            },
          ]}
          onPress={() => {
            setSelectedTab((current : string) => "panier");
          }}
        >
          <View>
            <PizzaIcon name="fire" color="black" size={22} />
          </View>
          <View>
            <AppText fontSize={10} fontWeight={700}>
              Paniier
            </AppText>
          </View>
        </Pressable>
        <Pressable
          style={[
            selectedTab == "compte"
              ? { backgroundColor: themeColors.secondaryColor }
              : { backgroundColor: "#fff" },
            {
              flex: 1,
              height: "75%",
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-evenly",
            },
          ]}
          onPress={() => {
            setSelectedTab((current : string) => "compte");
          }}
        >
          <View>
            <Icon name="account-alert-outline" color="black" size={26} />
          </View>
          <View>
            <AppText fontSize={10} fontWeight={700}>
              Compte
            </AppText>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#e2e2e2",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
});
export default Footer;
