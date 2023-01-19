
import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";

import {
  Root,
  RootPanierCycle,
  RootPizzaCycle,
} from "./InnerStackNavigation";

const Tab = createBottomTabNavigator();


export default function TabPanierNavigation() {
    return (
      <Tab.Navigator screenOptions={{ headerShown: false }} initialRouteName="RootPanierCyclePanier">
        <Tab.Screen
          name="CommanderPanier"
          component={RootPizzaCycle}
          options={{
            tabBarLabel: "Commander",
            tabBarIcon: ({ color, size }) => (
              <PizzaIcon name="pizza-slice" color="black" size={22} />
            ),
          }}
        />
        <Tab.Screen
          name="RootPanierCyclePanier"
          component={RootPanierCycle}
          options={{
            tabBarLabel: "Panier",
            tabBarIcon: ({ color, size }) => (
              <PizzaIcon name="fire" color="black" size={22} />
            ),
          }}
        />
        <Tab.Screen
          name="RootPanier"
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