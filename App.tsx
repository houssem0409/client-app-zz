import { StatusBar } from "expo-status-bar";
import { Linking, StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigation";
import * as React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import TodoProvider from "./utils/Theme/ThemeContext";
import { defaultStore } from "./store";
import { Provider } from "react-redux";
import { injectStore } from "./store/storeInterceptor";
import { useEffect } from "react";
import { PersistGate } from "redux-persist/integration/react";
import Constants from "expo-constants";
import { initializeApp, FirebaseApp } from "firebase/app";
import { NavigationContainerRef } from "@react-navigation/native";

import * as Permissions from "expo-permissions";
import {
  useFonts,
  Montserrat_100Thin,
  Montserrat_200ExtraLight,
  Montserrat_300Light,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  Montserrat_800ExtraBold,
  Montserrat_900Black,
  Montserrat_100Thin_Italic,
  Montserrat_200ExtraLight_Italic,
  Montserrat_300Light_Italic,
  Montserrat_400Regular_Italic,
  Montserrat_500Medium_Italic,
  Montserrat_600SemiBold_Italic,
  Montserrat_700Bold_Italic,
  Montserrat_800ExtraBold_Italic,
  Montserrat_900Black_Italic,
} from "@expo-google-fonts/montserrat";
import * as TaskManager from "expo-task-manager";
import * as Notifications from "expo-notifications";

import getFromSecureStorage from "./utils/secure-storage/getFromSecureStorage";
import CustomToast from "./components/custom-toast/CustomToast";
import { navigationRef } from "./navigationRef";
import SplashScreen from "./screens/SplashScreen";

/**revert chqnges */
export default function App() {
  const appStore = defaultStore;
  const [accountStatusStatus, setaccountStatusStatus] =
    React.useState<string>();
  const [token, setToken] = React.useState<string>();
  const [appReady, setAppReady] = React.useState(false);

  const firebaseConfig = {
    apiKey: "AIzaSyDkuuHHnjKSuIhTqZl9XM_4BQ9xZF-gTVE",
    authDomain: "pizzai-edbc9.firebaseapp.com",
    projectId: "pizzai-edbc9",
    storageBucket: "pizzai-edbc9.appspot.com",
    messagingSenderId: "383593695669",
    appId: "1:383593695669:web:1cd3e853a497b0145931fc",
    measurementId: "G-YRX2BBHVYP",
  };
  useEffect(() => {
    initializeApp(firebaseConfig);

    if (appStore) {
      injectStore(appStore);
    }
  }, [appStore]);

  useEffect(() => {
    // Simulate an asynchronous task, such as fetching data or initializing the app
    setTimeout(() => {
      setAppReady(true);
    }, 5000);
  }, []);

  const getMyStatus = async () => {
    const data = await getFromSecureStorage("accountStatus");
    return data;
  };
  React.useEffect(() => {
    const getInitialRoute = async () => {
      const token = await getFromSecureStorage("token");

      getMyStatus().then((res) => {
        if (res != null) {
          if (res.toUpperCase() == "VALID") {
            setaccountStatusStatus("Valid");
            setToken(token);
          } else if (res.toUpperCase() == "BLOCKED") {
            setaccountStatusStatus("Blocked");
            setToken(token);
          } else {
            setaccountStatusStatus("");
            setToken("");
          }
        }
      });
    };

    getInitialRoute();
  }, []);



  let [fontsLoaded] = useFonts({
    Montserrat_100Thin,
    Montserrat_200ExtraLight,
    Montserrat_300Light,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Montserrat_800ExtraBold,
    Montserrat_900Black,
    Montserrat_100Thin_Italic,
    Montserrat_200ExtraLight_Italic,
    Montserrat_300Light_Italic,
    Montserrat_400Regular_Italic,
    Montserrat_500Medium_Italic,
    Montserrat_600SemiBold_Italic,
    Montserrat_700Bold_Italic,
    Montserrat_800ExtraBold_Italic,
    Montserrat_900Black_Italic,
  });

  if (!fontsLoaded) {
    return null;
  } else if(!appReady){
    return(
    <SplashScreen/>
    )
     } else{
    return (
      <>
        <StatusBar translucent={true} />
        <CustomToast />
        <TodoProvider>
          <Provider store={appStore.store}>
            <PersistGate loading={null} persistor={appStore.persistor}>
              <NavigationContainer
                ref={navigationRef}
                linking={{
                  prefixes: [],
                  config: {
                    screens: {
                      Login: "login",
                      VerficationCode: "verification-code",
                      Register: "register",
                      Autorisation: "autorisation",
                      ProfileForm: "profile-form",
                      DrawerNavigation: "drawer",
                      Profile: "profile",
                      ProfileEdit: "profile-edit",
                      Settings: "settings",
                      RootWallet: "wallet",
                      Commandes: "commandes",
                    },
                  },
                  async getInitialURL() {
                    // First, you may want to do the default deep link handling
                    const url = await Linking.getInitialURL();
                    if (url !== null) {
                      return url;
                    }

                    // Handle URL from expo push notifications
                    console.log("yess");

                    const response =
                      await Notifications.getLastNotificationResponseAsync();
                    return response?.notification.request.content.data.url;
                  },
                }}
              >
                <View style={{ marginTop: Constants.statusBarHeight, flex: 1 }}>
                  <AppNavigator
                    initialRoute={accountStatusStatus}
                    token={token}
                  />
                </View>
              </NavigationContainer>
            </PersistGate>
          </Provider>
        </TodoProvider>
      </>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
