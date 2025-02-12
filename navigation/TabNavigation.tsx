import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Root, RootPanierCycle, RootPizzaCycle } from "./InnerStackNavigation";
import { themeColors } from "../utils/Theme/Colors";
import { Pressable, View } from "react-native";
import IconHome from "react-native-vector-icons/Ionicons";
import IconBasket from "react-native-vector-icons/MaterialCommunityIcons";
import IconExclamation from "react-native-vector-icons/AntDesign";

import IconSlider from "react-native-vector-icons/MaterialIcons";
import { Text } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { quantityInBasket } from "../utils";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  const { sellingType, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
  const state = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;
  const stateAccount = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const gettWalletSolde = async () => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token, setNetworkError)
      .then((response) => {
        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (response.success) {
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr --------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  const extraState = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  React.useEffect(() => {
    if (Boolean(stateAccount)) {
      gettWalletSolde();
    }
  }, []);

  const storeSelected = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store?.store?.name
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveBackgroundColor: "white",
        tabBarInactiveBackgroundColor: themeColors.whiteColor,
        tabBarActiveTintColor: themeColors.whiteColor,

        tabBarStyle: {
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          borderLeftWidth: 0.2,
          borderRightWidth: 0.2,
          overflow: "hidden",
          height: WINDOW_HEIGHT * 0.082,
          width: "100%",
          position: "absolute",
        },
      }}
      initialRouteName="RootPizzaCycle"
    >
      {sellingType == "delivery" ? (
        <Tab.Screen
          name="RootPizzaCycle"
          component={RootPizzaCycle}
          options={{
            tabBarHideOnKeyboard: true,
            tabBarLabelPosition: "beside-icon",
            tabBarLabel: "Acceuil",
            tabBarActiveTintColor:
              sellingType == "delivery"
                ? themeColors.btnGreen
                : themeColors.primaryRedColor,
            tabBarIcon: ({ color }) => (
              <IconHome name="home" color={color} size={26} />
            ),
          }}
        />
      ) : (
        <Tab.Screen
          name="RootPizzaCycle"
          component={RootPizzaCycle}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              if (Boolean(storeSelected)) {
                navigation.navigate("RootPizzaCycle", { screen: "Home" });
              } else {
                navigation.navigate("RootPizzaCycle", { screen: "Home" });
              }
              // add your conditions here
              // e.preventDefault(); // <-- this function blocks navigating to screen
            },
          }}
          options={{
            tabBarHideOnKeyboard: true,
            tabBarLabelPosition: "beside-icon",
            tabBarLabel: "Acceuil",
            tabBarActiveTintColor:
              sellingType == "delivery"
                ? themeColors.btnGreen
                : themeColors.primaryRedColor,
            tabBarIcon: ({ color }) => (
              <IconHome name="home" color={color} size={26} />
            ),
          }}
        />
      )}

      <Tab.Screen
        name="RootTabPanierCycleHome"
        component={RootPanierCycle}
        options={{
          tabBarLabelPosition: "beside-icon",
          tabBarHideOnKeyboard: true,

          tabBarLabel: "Panier",
          tabBarActiveTintColor:
            sellingType == "delivery"
              ? themeColors.btnGreen
              : themeColors.primaryRedColor,

          tabBarIcon: ({ color }) => (
            <Pressable
              onPress={() =>
                navigation.navigate("RootTabPanierCycleHome", {
                  screen: "PanierHome",
                })
              }
            >
              <IconBasket name="basket" color={color} size={26} />
              {state.length > 0 || extraState.length > 0 ? (
                <View
                  style={{
                    height: 25,
                    width: "auto",
                    minWidth: 25,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "red",
                    position: "absolute",
                    alignSelf: "flex-end",
                    borderRadius: 50,
                    left: -8,
                    top: -8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      alignSelf: "center",
                      color: "white",
                    }}
                  >
                    {quantityInBasket(state, extraState)}
                  </Text>
                </View>
              ) : (
                <></>
              )}
            </Pressable>
          ),
        }}
      />
      {!Boolean(stateAccount) ? (
        <Tab.Screen
          name="RootTabHome"
          component={Root}
          listeners={{
            tabPress: () => {
              // add your conditions here
              // e.preventDefault(); // <-- this function blocks navigating to screen
              navigation.navigate("Login");
            },
          }}
          options={{
            tabBarLabelPosition: "beside-icon",
            tabBarHideOnKeyboard: true,

            tabBarLabel: "Paramètres",
            tabBarActiveTintColor:
              sellingType == "delivery"
                ? themeColors.btnGreen
                : themeColors.primaryRedColor,

            tabBarIcon: ({ color, size }) => (
              <Pressable>
                {!Boolean(stateAccount) ? (
                  <IconExclamation
                    name="exclamationcircle"
                    size={14}
                    color="red"
                    style={{
                      position: "absolute",
                      zIndex: 2,
                      marginLeft: 8,
                      backgroundColor: "white",
                    }}
                  />
                ) : (
                  <></>
                )}
                <IconSlider name="settings" color={color} size={26} />
              </Pressable>
            ),
          }}
        />
      ) : (
        <Tab.Screen
          name="RootTabHome"
          component={Root}
          listeners={{
            tabPress: (e) => {
              // add your conditions here
              e.preventDefault(); // <-- this function blocks navigating to screen
              navigation.navigate("Settings");
            },
          }}
          options={{
            tabBarLabelPosition: "beside-icon",

            tabBarLabel: "Paramètres",
            tabBarHideOnKeyboard: true,
            tabBarActiveTintColor: "white",

            tabBarIcon: ({ color }) => (
              <Pressable>
                {!Boolean(stateAccount) ? (
                  <IconExclamation
                    name="exclamationcircle"
                    size={14}
                    color="red"
                    style={{
                      position: "absolute",
                      zIndex: 2,
                      marginLeft: 8,
                      backgroundColor: "white",
                    }}
                  />
                ) : (
                  <></>
                )}
                <IconSlider name="settings" color={color} size={26} />
              </Pressable>
            ),
          }}
        />
      )}
    </Tab.Navigator>
  );
}
