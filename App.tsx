import TodoProvider from "./utils/Theme/ThemeContext";
import { defaultStore } from "./store";
import { injectStore } from "./store/storeInterceptor";
import { useEffect } from "react";
import { PersistGate } from "redux-persist/integration/react";
import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { StatusBar } from "expo-status-bar";
import { Alert, AppState, AppStateStatus, Linking, PermissionsAndroid, Platform, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigation";
import * as React from "react";
import { Provider, useStore } from "react-redux";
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
import { StripeProvider } from "@stripe/stripe-react-native";
import * as Updates from "expo-updates";
import envconf from "./envConf";

import getFromSecureStorage from "./utils/secure-storage/getFromSecureStorage";
import CustomToast from "./components/custom-toast/CustomToast";
import { navigationRef } from "./navigationRef";
import SplashScreenComponent from "./components/SplashScreen";
import TextEncodingPolyfill from "text-encoding";
import { useKeepAwake } from "expo-keep-awake";
import useLocationWatcher from "./utils/useLocationWatcher";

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

  // const appState = React.useRef(AppState.currentState);
  // const isReloading = React.useRef(false); // Prevent multiple reloads
  // const [isRequestingPermission, setIsRequestingPermission] = React.useState(false); // Track permission requests

  // const requestPermission = async () => {
  //   try {
  //     setIsRequestingPermission(true); // Mark permission request as active

  //     if (Platform.OS === "android") {
  //       await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
  //     } else {
  //       // iOS permission handling (if needed)
  //     }
  //   } catch (error) {
  //     console.error("Permission request failed:", error);
  //   } finally {
  //     setIsRequestingPermission(false); // Reset after permission request
  //   }
  // };

  // useEffect(() => {
  //   const handleAppStateChange = async (nextAppState) => {
  //     console.log(`AppState changed: ${appState.current} -> ${nextAppState}`);

  //     // Avoid reload if a permission request caused the transition
  //     if (isRequestingPermission) {
  //       console.log("Skipping reload due to permission request.");
  //       appState.current = nextAppState;
  //       return;
  //     }

  //     // Reload only when transitioning from background to active
  //     if (appState.current === "background" && nextAppState === "active") {
  //       console.log("App is coming to the foreground!");
  //       if (!isReloading.current) {
  //         isReloading.current = true; // Prevent further reloads
  //         try {
  //           await Updates.reloadAsync(); // Reload the app
  //         } catch (error) {
  //           console.error("Failed to reload app:", error);
  //         } finally {
  //           isReloading.current = false; // Reset reloading flag
  //         }
  //       }
  //     }

  //     // Update app state
  //     appState.current = nextAppState;
  //   };

  //   const subscription = AppState.addEventListener("change", handleAppStateChange);

  //   return () => {
  //     subscription.remove();
  //   };
  // }, [isRequestingPermission]);



  if (!fontsLoaded) {
    return null;
  } else if (!appReady) {
    return <SplashScreenComponent setAppReady={setAppReady} />;
  } else {
    return (
      <>
        <StripeProvider
          publishableKey={envconf?.EXPO_PUBLIC_PUBLICHABLEKEY}
          merchantIdentifier={envconf?.EXPO_PUBLIC_MERCHANTIDENTIFIER} // required for Apple Pay
          urlScheme={envconf?.EXPO_PUBLIC_URLSCHEME} // required for 3D Secure and bank redirects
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
