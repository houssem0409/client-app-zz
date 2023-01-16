import * as React from "react";
import { Button, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { CommandesScreen } from "../screens/CommandesScreen";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../utils/Theme/Colors";

import { ProfileScreen } from "../screens/ProfileScreen";
import DrawerNavigation, {
  Root,
  RootPanierCycle,
  RootPizzaCycle,
} from "./DrawerNavigation";
import { PanierScreen } from "../screens/PanierScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Commander"
        component={RootPizzaCycle}
        options={{
          tabBarLabel: "Commander",
          tabBarIcon: ({ color, size }) => (
            <PizzaIcon name="pizza-slice" color="black" size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="RootPanierCycle"
        component={RootPanierCycle}
        options={{
          tabBarLabel: "Panier",
          tabBarIcon: ({ color, size }) => (
            <PizzaIcon name="fire" color="black" size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Root"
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
