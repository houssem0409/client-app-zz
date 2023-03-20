import { NavigationContext } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React, { useEffect } from "react";
import ChatScreen from "../screens/ChatScreen";
import { OrderAcceptedScreen } from "../screens/OrderAcceptedScreen";
import { OrderTrackingScreen } from "../screens/OrderTrackingScreen";
import { PanierScreen } from "../screens/PanierScreen";
import { PizzaDefaultScreen } from "../screens/PizzaDefaultScreen";
import { PizzaOrderScreen } from "../screens/PizzaOrderScreen";
import { PizzaSizeScreen } from "../screens/PizzaSizeScreen";
import { PizzaStoreScreen } from "../screens/PizzaStoreScreen";
import { PizzaToppingScreen } from "../screens/PizzaToppingScreen";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { RechargeAccountOtherScreen } from "../screens/RechargeAccountOtherScreen";
import { RechargeScreen } from "../screens/RechargeScreen";
import { TransferScreen } from "../screens/TransferScreen";
import { ValidPayementScreen } from "../screens/ValidPayementScreen";
import WalletScreen from "../screens/WalletScreen";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

const StackInnerPanier = createStackNavigator();
const StackInner = createStackNavigator();
const StackInnerHome = createStackNavigator();

export function Root() {

  const navigation: any = React.useContext(NavigationContext);

  const actionAccount = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    console.log("phone", phone);

    phone == null
      ? navigation.navigate("Login")
      : navigation.navigate("RootTabHome", {
          screen: "Profile",
        });
  };
  useEffect(()=> {
    actionAccount()
  }, [])
  return (
    <StackInner.Navigator initialRouteName="Profile">
      <StackInner.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <StackInner.Screen
        name="ProfileEdit"
        component={ProfileEditScreen}
        options={{ headerShown: false }}
      />
    </StackInner.Navigator>
  );
}

export const RootPizzaCycle = () => {
  return (
    <StackInnerHome.Navigator initialRouteName="Home">
      <StackInnerHome.Screen
        name="PizzaStore"
        component={PizzaStoreScreen}
        options={{ headerShown: false }}
      />
      <StackInnerHome.Screen
        name="Home"
        component={PizzaDefaultScreen}
        options={{ headerShown: false }}
      />
      <StackInnerHome.Screen
        name="PizzaSize"
        component={PizzaSizeScreen}
        options={{ headerShown: false }}
      />
      <StackInnerHome.Screen
        name="PizzaTopping"
        component={PizzaToppingScreen}
        options={{ headerShown: false }}
      />
      <StackInnerHome.Screen
        name="PizzaOrder"
        component={PizzaOrderScreen}
        options={{ headerShown: false }}
      />
    </StackInnerHome.Navigator>
  );
};
export function RootPanierCycle() {
  return (
    <StackInnerPanier.Navigator initialRouteName="PanierHome">
      <StackInnerPanier.Screen
        name="PanierHome"
        component={PanierScreen}
        options={{ headerShown: false }}
      />
      <StackInnerPanier.Screen
        name="ValidPayement"
        component={ValidPayementScreen}
        options={{ headerShown: false }}
      />
      <StackInnerPanier.Screen
        name="OrderAccepted"
        component={OrderAcceptedScreen}
        options={{ headerShown: false }}
      />
      <StackInnerPanier.Screen
        name="OrderTracking"
        component={OrderTrackingScreen}
        options={{ headerShown: false }}
      />
      <StackInnerPanier.Screen
        name="Chat"
        component={ChatScreen}
        options={{ headerShown: false }}
      />
    </StackInnerPanier.Navigator>
  );
}
