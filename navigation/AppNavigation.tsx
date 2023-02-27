import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import ConfirmCode from "../components/ConfirmCode";
import ProfileForm from "../components/Profile/ProfileForm";
import AutorisationScreen from "../screens/AutorisationScreen";
import DrawerNavigation from "./DrawerNavigation";
import { Image, TouchableOpacity, View } from "react-native";
import TabNavigation from "./TabNavigation";

const AppNavigator = ({initialRoute} : any) => {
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

  return (
    <Stack.Navigator 
    initialRouteName={
      initialRoute && initialRoute?.toUpperCase() === "VALID"
        ? "Autorisation"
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
