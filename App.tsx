import { StatusBar } from "expo-status-bar";
import { Alert, Linking, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigation";
import * as React from "react";
import TodoProvider from "./utils/Theme/ThemeContext";
import { defaultStore } from "./store";
import { Provider, useStore } from "react-redux";
import { injectStore } from "./store/storeInterceptor";
import { useEffect } from "react";
import { PersistGate } from "redux-persist/integration/react";
import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { TextEncoder, TextDecoder } from "text-encoding";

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
import * as Notifications from "expo-notifications";
import * as Updates from "expo-updates";
import { StripeProvider } from "@stripe/stripe-react-native";

import getFromSecureStorage from "./utils/secure-storage/getFromSecureStorage";
import CustomToast from "./components/custom-toast/CustomToast";
import { navigationRef } from "./navigationRef";
import SplashScreenComponent from "./components/SplashScreen";
import TextEncodingPolyfill from "text-encoding";
import { useKeepAwake } from "expo-keep-awake";

/**revert changes */
export default function App() {
  useKeepAwake();
  //TO FIX ERROR IN QR CODE GENERATOR PACKAGE
  Object.assign(global, {
    TextEncoder: TextEncodingPolyfill.TextEncoder,
    TextDecoder: TextEncodingPolyfill.TextDecoder,
    BigInt: BigInt,
  });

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

  useEffect(() => {
    const checkForUpdate = async () => {
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          // Prompt user to update
          Alert.alert(
            "Update Available",
            "A new version of the app is available. Please update to continue.",
            [
              {
                text: "Update Now",
                onPress: async () => {
                  await Updates.fetchUpdateAsync();
                  await Updates.reloadAsync(); // Reload the app to apply the update
                },
              },
            ]
          );
        }
      } catch (error) {
        console.error("Error checking for updates:", error);
      }
    };

    checkForUpdate();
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
  } else if (!appReady) {
    return <SplashScreenComponent setAppReady={setAppReady} />;
  } else {
    return (
      <>
        <StripeProvider
          publishableKey="pk_live_51Q9saTBwBpv7xUfOPVPwj2kZU8B97Aod2p4m6qTzH1KCghW3lIuN1WIdDMzZs46KNVwEbxykhbNn282fiFXzzMfs009y89LGJt
"
        >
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
                      const url = await Linking.getInitialURL();
                      if (url !== null) {
                        return url;
                      }

                      const response =
                        await Notifications.getLastNotificationResponseAsync();
                      return response?.notification.request.content.data.url;
                    },
                  }}
                >
                  <View
                    style={{ marginTop: Constants.statusBarHeight, flex: 1 }}
                  >
                    <AppNavigator
                      initialRoute={accountStatusStatus}
                      token={token}
                      setAppReady={setAppReady}
                    />
                  </View>
                </NavigationContainer>
              </PersistGate>
            </Provider>
          </TodoProvider>
        </StripeProvider>
      </>
    );
  }
}
