import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";

import {
  Root,
  RootPanierCycle,
  RootPizzaCycle,
} from "./DrawerNavigation";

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
