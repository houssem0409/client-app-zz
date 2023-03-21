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

const AppNavigator = ({ initialRoute , token }: any) => {
  return (
    <Stack.Navigator
      initialRouteName={
        initialRoute && initialRoute?.toUpperCase() === "VALID" && token != null
          ? "Autorisation"
          : token != null &&  initialRoute?.toUpperCase() != "VALID" ? 
          "DrawerNavigation"
          :
          "Login"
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
