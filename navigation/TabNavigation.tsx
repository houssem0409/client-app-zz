import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";

import { Root, RootPanierCycle, RootPizzaCycle } from "./InnerStackNavigation";
import { themeColors } from "../utils/Theme/Colors";
import { View } from "react-native";
import IconHome from "react-native-vector-icons/Octicons"
import IconBasket from "react-native-vector-icons/AntDesign"
import IconSlider from "react-native-vector-icons/FontAwesome"
const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: "#FFFBF6",
        tabBarInactiveBackgroundColor: themeColors.whiteColor,
        tabBarActiveTintColor: themeColors.TextColor,
      }}
    >
      <Tab.Screen
        name="CommanderHome"
        component={RootPizzaCycle}
        options={{
          tabBarLabelPosition : "beside-icon",
          tabBarLabel: "Commander",
          tabBarIcon: ({ color, size }) => (
            <IconHome name="home" color="black" size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="RootTabPanierCycleHome"
        component={RootPanierCycle}
        options={{
          tabBarLabelPosition : "beside-icon",

          tabBarLabel: "Panier",
          tabBarIcon: ({ color, size }) => (
            <IconBasket name="shoppingcart" color="black" size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="RootTabHome"
        component={Root}
        options={{
          tabBarLabelPosition : "beside-icon",

          tabBarLabel: "compte",
          tabBarIcon: ({ color, size }) => (
            <IconSlider name="sliders" color="black" size={26} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
