import * as React from "react";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import PizzaIcon from "react-native-vector-icons/FontAwesome5";

import { Root, RootPanierCycle, RootPizzaCycle } from "./InnerStackNavigation";
import { themeColors } from "../utils/Theme/Colors";
import { Pressable, View } from "react-native";
import IconHome from "react-native-vector-icons/Octicons";
import IconBasket from "react-native-vector-icons/AntDesign";
import IconSlider from "react-native-vector-icons/FontAwesome";
import { Text } from "react-native";
import { useSelector } from "react-redux";
import { NavigationContext } from "@react-navigation/native";
import { isAuthenticated } from "../utils";
import { is } from "immer/dist/internal";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  const state = useSelector((state: any) => state.entities.orderSlice.product);
  const navigation: any = React.useContext(NavigationContext);
  const [auth, setAuth] = React.useState<boolean>();
  const actionAccount = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    console.log("phone", phone);

    phone == null
      ? navigation.navigate("Login")
      : navigation.navigate("RootTabHome", {
          screen: "Profile",
        });
  };
  isAuthenticated().then((res) => {
    console.log(res);
  });

  React.useEffect(() => {
    isAuthenticated().then((res) => {
      res ? setAuth(true) : setAuth(false);
    });
  }, []);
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
          tabBarLabelPosition: "beside-icon",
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
          tabBarLabelPosition: "beside-icon",

          tabBarLabel: "Panier",
          tabBarIcon: ({ color, size }) => (
            <Pressable
              onPress={() =>
                navigation.navigate("RootTabPanierCycleHome", {
                  screen: "PanierHome",
                })
              }
            >
              <IconBasket name="shoppingcart" color="black" size={26} />
              {state.length > 0 ? (
                <View
                  style={{
                    height: 12,
                    width: 12,
                    backgroundColor: "red",
                    position: "absolute",
                    alignSelf: "flex-end",
                    borderRadius: 5,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 8,
                      fontWeight: "700",
                      alignSelf: "center",
                      color: "white",
                    }}
                  >
                    {state.length}
                  </Text>
                </View>
              ) : (
                <></>
              )}
            </Pressable>
          ),
        }}
      />
      <Tab.Screen
        name="RootTabHome"
        component={Root}
        options={{
          tabBarLabelPosition: "beside-icon",

          tabBarLabel: "compte",

          tabBarIcon: ({ color, size }) => (
            <Pressable>
              {!auth ? (
                <IconBasket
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
              <IconSlider name="sliders" color="black" size={26} />
            </Pressable>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
