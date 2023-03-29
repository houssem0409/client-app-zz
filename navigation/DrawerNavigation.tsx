import "react-native-gesture-handler";

import * as React from "react";
import { View, TouchableOpacity, Image, Text } from "react-native";

import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator } from "@react-navigation/drawer";

import { CommandesScreen } from "../screens/CommandesScreen";
import TabNavigation from "./TabNavigation";
import { ProfileScreen } from "../screens/ProfileScreen";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import WalletScreen from "../screens/WalletScreen";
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
import { getSolde, getUser } from "../services/User.service";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { QrCodeScanner } from "../screens/QrCodeScanner";
import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";

import { SafeAreaView, StyleSheet } from "react-native";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import { themeColors } from "../utils/Theme/Colors";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import RecieveFundsScreen from "../screens/RecieveFundsScreen";
import SendFundsScreen from "../screens/SendFundsScreen";
import TransactionsHistory from "../screens/TransactionsHistory";
import { onSocketDisconnect } from "../utils/socket/socketEvents";

const StackInner = createStackNavigator();
const StackInnerWallet = createStackNavigator();
const StackInnerHome = createStackNavigator();

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const StackInnerPanier = createStackNavigator();

// export function Root() {
//   return (
//     <StackInner.Navigator initialRouteName="Profile">
//       <StackInner.Screen
//         name="Profile"
//         component={ProfileScreen}
//         options={{ headerShown: false }}
//       />
//       <StackInner.Screen
//         name="ProfileEdit"
//         component={ProfileEditScreen}
//         options={{ headerShown: false }}
//       />
//     </StackInner.Navigator>
//   );
// }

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

function DrawerNavigation({ navigation }: any) {
  const { setSellingType, sellingType, userData, setUserData } =
    React.useContext(TodoContext) as TodoContextType;
  const store = useStore() as Store;

  const gettWalletSolde = async () => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
        if (response.success) {
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  const getUserData = () => {
    getUser().then((response) => {
      setUserData(response);
    });
  };

  React.useEffect(() => {
    getUserData();
    gettWalletSolde();
  }, []);

  const CustomSidebarMenu = (props: any) => {
    const [status, setStatus] = React.useState("");

    const getStatus = async () => {
      const data = await getFromSecureStorage("accountStatus");
      return data;
    };

    React.useEffect(() => {
      getStatus().then((res) => {
        if (res?.toUpperCase() == "VALID") {
          setStatus("Valid");
        } else if (res?.toUpperCase() == "BLOCKED") {
          setStatus("Blocked");
        }
      });
    }, []);
    const disconnectClick = async () => {
      await deleteFromSecureStorage("token");
      await deleteFromSecureStorage("publicKey");
      await deleteFromSecureStorage("privateKey");
      await deleteFromSecureStorage("accountStatus");
      await deleteFromSecureStorage("phoneNumber");
      try {
        const selected = {
          name: "",
          isSelected: true,
          latitude: 35.55,
          longtitude: 10.11,
          id: "",
        };
        store.dispatch({
          type: "addressSlice/setAddress",
          payload: {
            selected,
          },
        });
      } catch (error) {
        console.log("error redux store", error);
      }
      try {
        store.dispatch({
          type: "accountStatusSlice/setStatus",
          payload: { status: "" },
        });
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      }

      onSocketDisconnect();
      navigation.navigate("Login");
    };

    const stateStatus = useSelector(
      (state: Storage) => state.entities.accountStatusSlice.status
    );
    return (
      <SafeAreaView style={{ flex: 1 }}>
        {/*Top Large Image */}
        <Image
          source={require("./../assets/PizzaFactoryLogo.png")}
          style={styles.Logo}
        />
        <DrawerContentScrollView {...props}>
          <DrawerItemList {...props} />
          {stateStatus.toUpperCase() == "VALID" ||
          stateStatus.toUpperCase() == "BLOCKED" ? (
            <DrawerItem
              label="Déconnexion"
              allowFontScaling={true}
              onPress={() => disconnectClick()}
            />
          ) : (
            <DrawerItem
              label="Connect"
              allowFontScaling={true}
              onPress={() => {
                navigation.navigate("Login");
              }}
            />
          )}
        </DrawerContentScrollView>
      </SafeAreaView>
    );
  };

  const status = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const Pannier = true;
  const initialRouteName = "RootPanierCycle";
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomSidebarMenu {...props} />}
    >
      <Drawer.Screen
        name="tabnav"
        options={{ drawerLabel: "Acceuil" }}
        component={TabNavigation}
      />
      {status.toUpperCase() == "VALID" || status.toUpperCase() == "BLOCKED" ? (
        <Drawer.Screen
          name="Commandes"
          options={{ drawerLabel: "Commandes" }}
          component={CommandesScreen}
        />
      ) : null}

      {status.toUpperCase() == "VALID" || status.toUpperCase() == "BLOCKED" ? (
        <Drawer.Screen
          name="RootWallet"
          options={{ drawerLabel: "Wallet" }}
          component={RootWallet}
        />
      ) : null}
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  sideMenuProfileIcon: {
    resizeMode: "center",
    width: 100,
    height: 100,
    borderRadius: 100 / 2,
    alignSelf: "center",
  },
  iconStyle: {
    width: 15,
    height: 15,
    marginHorizontal: 5,
  },
  customItem: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 120,
    width: 120,
    resizeMode: "contain",
  },
});

export default DrawerNavigation;
