import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import ConfirmCode from "../components/ConfirmCode";
import ProfileForm from "../components/Profile/ProfileForm";
import AutorisationScreen from "../screens/AutorisationScreen";
import DrawerNavigation from "./DrawerNavigation";
import TabNavigation from "./TabNavigation";
import socket from "../utils/socket/socket";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { useState } from "react";
const AppNavigator = ({ initialRoute, token }: any) => {
  // const [status , setStatus] = useState("")
  const store = useStore() as Store;

  const status = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  socket.on("ClientUpdate", (data) => {
    if (data) {
      try {
        store.dispatch({
          type: "accountStatusSlice/setStatus",
          payload: { status: data?.Status },
        });
      } catch (error) {
        console.log("errorrrr ------", error);
      }
    }
  });
  console.log("====================================");
  console.log("hhhhhh", initialRoute);
  console.log("====================================");
  return (
    <Stack.Navigator
      initialRouteName={
        initialRoute && initialRoute?.toUpperCase() === "VALID"
          ? "DrawerNavigation"
          : initialRoute && initialRoute?.toUpperCase() === "BLOCKED"
          ? "DrawerNavigation"
          : "Login"
      }
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VerficationCode"
        component={VerficationCodeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ConfirmCode"
        component={ConfirmCode}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Autorisation"
        component={AutorisationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProfileForm"
        component={ProfileForm}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DrawerNavigation"
        component={DrawerNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TabNavigation"
        component={TabNavigation}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
export default AppNavigator;
