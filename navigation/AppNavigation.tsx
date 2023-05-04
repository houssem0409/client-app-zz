import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import ConfirmCode from "../components/ConfirmCode";
import ProfileForm from "../components/Profile/ProfileForm";
import AutorisationScreen from "../screens/AutorisationScreen";
// import DrawerNavigation from "./DrawerNavigation";
import TabNavigation from "./TabNavigation";
import socket from "../utils/socket/socket";
import { useStore } from "react-redux";

import { Store } from "redux";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingScreen } from "../screens/SettingsScreen";
import { RootCommandeCycle, RootWallet } from "./InnerStackNavigation";
import { CommandesScreen } from "../screens/CommandesScreen";
interface prop {
  initialRoute: string;
  token: string;
}
const AppNavigator = ({ initialRoute, token }: prop) => {
  const store = useStore() as Store;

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
        component={TabNavigation}
        options={{ headerShown: false }}
      />
      {/* <Stack.Screen
        name="TabNavigation"
        component={TabNavigation}
        options={{ headerShown: false }}
      /> */}
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProfileEdit"
        component={ProfileEditScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RootWallet"
        component={RootWallet}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name="Commandes"
        component={RootCommandeCycle}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
export default AppNavigator;
