import "react-native-gesture-handler";

import * as React from "react";
import { View, TouchableOpacity, Image, Text } from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";

import RegisterScreen from "../screens/RegisterScreen";
import { CommandesScreen } from "../screens/CommandesScreen";
// Import Custom Sidebar
import CustomSidebarMenu from "./CustomSidebarMenu";
import TabNavigation from "./TabNavigation";
import { ProfileScreen } from "../screens/ProfileScreen";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { WalletScreen } from "../screens/WalletScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { PanierScreen } from "../screens/PanierScreen";
import { RechargeScreen } from "../screens/RechargeScreen";
import { PizzaDefaultScreen } from "../screens/PizzaDefaultScreen";
import { PizzaSizeScreen } from "../screens/PizzaSizeScreen";
import { PizzaToppingScreen } from "../screens/PizzaToppingScreen";
import { PizzaOrderScreen } from "../screens/PizzaOrderScreen";
import { TransferScreen } from "../screens/TransferScreen";
import { RechargeAccountOtherScreen } from "../screens/RechargeAccountOtherScreen";
import { ValidPayementScreen } from "../screens/ValidPayementScreen";
import { OrderAcceptedScreen } from "../screens/OrderAcceptedScreen";
import { OrderTrackingScreen } from "../screens/OrderTrackingScreen";
import ChatScreen from "../screens/ChatScreen";
import { PizzaStoreScreen } from "../screens/PizzaStoreScreen";
import { getUser } from "../services/User.service";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import TabPanierNavigation from "./TabPanierNavigation";
import TabAccountNavigation from "./TabAccountNavigation";
import { Root, RootPanierCycle, RootPizzaCycle } from "./InnerStackNavigation";
import QrCodeScanner from "../screens/QrCodeScanner";

const StackInner = createStackNavigator();
const StackInnerWallet = createStackNavigator();
const StackInnerHome = createStackNavigator();

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const StackInnerPanier = createStackNavigator();

const NavigationDrawerStructure = (props: any) => {
  //Structure for the navigatin Drawer
  const toggleDrawer = () => {
    //Props to open/close the drawer
    props.navigationProps.toggleDrawer();
  };

  return (
    <View style={{ flexDirection: "row", backgroundColor: "green" }}>
      <TouchableOpacity onPress={toggleDrawer}>
        {/*Donute Button Image */}
        <Image
          source={{
            uri: "https://raw.githubusercontent.com/AboutReact/sampleresource/master/drawerWhite.png",
          }}
          style={{ width: 25, height: 25, marginLeft: 5 }}
        />
      </TouchableOpacity>
    </View>
  );
};

function RootWallet() {
  return (
    <StackInnerWallet.Navigator initialRouteName="WalletHome">
      <StackInnerWallet.Screen
        name="WalletHome"
        component={WalletScreen}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="Recharge"
        component={RechargeScreen}
        options={{ headerShown: false }}
      />
      <StackInnerWallet.Screen
        name="Transfer"
        component={TransferScreen}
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
    </StackInnerWallet.Navigator>
  );
}

function DrawerNavigation() {
  const { setSellingType, sellingType, userData, setUserData } =
    React.useContext(TodoContext) as TodoContextType;

  const getUserData = () => {
    getUser().then((response) => {
      setUserData(response);
    });
  };

  React.useEffect(() => {
    getUserData();
  }, []);

  const Pannier = true;
  const initialRouteName = "RootPanierCycle";

  return (
    <Drawer.Navigator
      backBehavior="history"
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomSidebarMenu {...props} />}
    >
      <Drawer.Screen
        name="tabnav"
        options={{ drawerLabel: "Acceuil" }}
        component={RootPizzaCycle}
      />
      <Drawer.Screen
        name="Commandes"
        options={{ drawerLabel: "Commandes" }}
        component={CommandesScreen}
      />
      <Drawer.Screen
        name="RootPanierCycle"
        options={{ drawerLabel: "Panier" }}
        component={RootPanierCycle}
      />

      <Drawer.Screen
        name="Root"
        options={{ drawerLabel: "Compte" }}
        component={Root}
      />
      <Drawer.Screen
        name="RootWallet"
        options={{ drawerLabel: "Wallet" }}
        component={RootWallet}
      />
    </Drawer.Navigator>
  );
}

export default DrawerNavigation;
