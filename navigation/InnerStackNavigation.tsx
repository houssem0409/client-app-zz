import { useIsFocused } from "@react-navigation/native";
import {
  CardStyleInterpolators,
  createStackNavigator,
} from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import { CommandesScreen } from "../screens/CommandesScreen";
import { OrderAcceptedScreen } from "../screens/OrderAcceptedScreen";
import { OrderTrackingScreen } from "../screens/OrderTrackingScreen";
import { PanierScreen } from "../screens/PanierScreen";
import { PizzaDefaultScreen } from "../screens/PizzaDefaultScreen";
import { PizzaOrderScreen } from "../screens/PizzaOrderScreen";
import { PizzaSizeScreen } from "../screens/PizzaSizeScreen";
import { PizzaStoreScreen } from "../screens/PizzaStoreScreen";
import { PizzaToppingScreen } from "../screens/PizzaToppingScreen";
import { QrCodeScanner } from "../screens/QrCodeScanner";
import { RechargeAccountOtherScreen } from "../screens/RechargeAccountOtherScreen";
import RecieveFundsScreen from "../screens/RecieveFundsScreen";
import SendFundsScreen from "../screens/SendFundsScreen";
import { SettingScreen } from "../screens/SettingsScreen";
import TransactionsHistory from "../screens/TransactionsHistory";
import { ValidPayementScreen } from "../screens/ValidPayementScreen";
import WalletScreen from "../screens/WalletScreen";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";

const StackInnerPanier = createStackNavigator();
const StackInner = createStackNavigator();
const StackInnerHome = createStackNavigator();
const StackInnerWallet = createStackNavigator();

export function Root() {
  return (
    <StackInner.Navigator initialRouteName="Settings">
      <StackInner.Screen
        name="Settings"
        component={SettingScreen}
        options={{ headerShown: false }}
      />
    </StackInner.Navigator>
  );
}

export const RootPizzaCycle = () => {
  const { sellingType } = React.useContext(AppContext) as AppContextType;
  const isFocused = useIsFocused();
  const [initialRouteName, setInitialRouteName] = useState("Home");
  console.log("selling type ===>", sellingType);
  console.log(initialRouteName);

  useEffect(() => {
    if (sellingType == "delivery") {
      setInitialRouteName("Home");
    } else {
      setInitialRouteName("PizzaStore");
    }
  }, [isFocused]);
  return (
    <StackInnerHome.Navigator initialRouteName={initialRouteName}>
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
    </StackInnerPanier.Navigator>
  );
}

export function RootCommandeCycle() {
  return (
    <StackInnerPanier.Navigator initialRouteName="CommandeScreen">
      <StackInnerPanier.Screen
        name="CommandeScreen"
        component={CommandesScreen}
        options={{
          headerShown: false,
          animationTypeForReplace: "push",
          gestureEnabled: true,
          gestureDirection: "horizontal",
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
      <StackInnerPanier.Screen
        name="AcceptedScreen"
        component={OrderAcceptedScreen}
        options={{
          headerShown: false,
          animationTypeForReplace: "push",

          gestureEnabled: true,
          gestureDirection: "horizontal",
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
      <StackInnerPanier.Screen
        name="TrackingScreen"
        component={OrderTrackingScreen}
        options={{
          headerShown: false,
          animationTypeForReplace: "push",
          gestureEnabled: true,
          gestureDirection: "horizontal",
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
    </StackInnerPanier.Navigator>
  );
}

export function RootWallet() {
  return (
    <StackInnerWallet.Navigator initialRouteName="WalletHome">
      <StackInnerWallet.Screen
        name="WalletHome"
        component={WalletScreen}
        options={{ headerShown: false }}
      />

      <StackInnerWallet.Screen
        name="RechargeAccountOther"
        component={RechargeAccountOtherScreen}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="QrCodeScanner"
        component={QrCodeScanner}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="RecieveFundsScreen"
        component={RecieveFundsScreen}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="SendFundsScreen"
        component={SendFundsScreen}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="TransactionsHistoryScreen"
        component={TransactionsHistory}
        options={{ headerShown: false }}
      />
    </StackInnerWallet.Navigator>
  );
}
