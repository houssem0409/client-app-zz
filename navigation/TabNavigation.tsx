import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";

import { Root, RootPanierCycle, RootPizzaCycle } from "./InnerStackNavigation";
import { themeColors } from "../utils/Theme/Colors";
import { View } from "react-native";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor : "#FFFBF6",
        tabBarInactiveBackgroundColor : themeColors.whiteColor,
        tabBarActiveTintColor : themeColors.TextColor
      }}
    >
      <Tab.Screen
        name="CommanderHome"
        component={RootPizzaCycle}
        options={{
          tabBarLabel: "Commander",
          tabBarIcon: ({ color, size }) => (
            <PizzaIcon name="pizza-slice" color="black" size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="RootTabPanierCycleHome"
        component={RootPanierCycle}
        options={{
          tabBarLabel: "Panier",
          tabBarIcon: ({ color, size }) => (
            <PizzaIcon name="fire" color="black" size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="RootTabHome"
        component={Root}
        options={{
          tabBarLabel: "compte",
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-alert-outline" color="black" size={26} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
