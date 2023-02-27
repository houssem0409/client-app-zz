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
import { Text } from "react-native"; 
import { useSelector } from "react-redux";
const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  const state = useSelector((state : any) => state.entities.orderSlice.product)
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: "#FFFBF6",
        tabBarInactiveBackgroundColor: themeColors.whiteColor,
        tabBarActiveTintColor: themeColors.TextColor,
      }}
      initialRouteName="RootPizzaCycle"
    >
      <Tab.Screen
        name="RootPizzaCycle"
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
            <View>

              <IconBasket name="shoppingcart" color="black" size={26} />
              <View style={{height : 12 , width : 12 , backgroundColor : "red" , position : "absolute" , alignSelf : "flex-end" , borderRadius : 5}}>
                <Text style={{fontSize : 8 , fontWeight : "700" , alignSelf : "center" , color : "white"}}>{state.length}</Text>
              </View>
            </View>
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
