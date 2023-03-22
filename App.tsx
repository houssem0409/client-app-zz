import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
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
import { ToastProvider } from "react-native-toast-notifications";

import getFromSecureStorage from "./utils/secure-storage/getFromSecureStorage";
import CustomToast from "./components/custom-toast/CustomToast";
import { onSocketConnect } from "./utils/socket/socketEvents";
import socket from "./utils/socket/socket";
import saveToSecureStorage from "./utils/secure-storage/saveToSecureStorage";
const Drawer = createDrawerNavigator();

/**revert chqnges */
export default function App() {
  const appStore = defaultStore;
  const [accountStatusStatus, setaccountStatusStatus] =
    React.useState<string>();
  const [token, setToken] = React.useState<string>();

  useEffect(() => {
    if (appStore) {
      injectStore(appStore);
    }

    const publicKey = getFromSecureStorage("publicKey");
    const privateKey = getFromSecureStorage("privateKey");
    const token = getFromSecureStorage("token");
    const accountStatus = getFromSecureStorage("accountStatus");
  }, [appStore]);

  const getMyPhone = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };
  const getMyStatus = async () => {
    const data = await getFromSecureStorage("accountStatus");
    return data;
  };
  React.useEffect(() => {
    socket.on("ClientUpdate", (data) => {
      if (data) {
        getMyPhone().then((res) => {
          if (res != null) {
            if (data?.phoneNumber == res) {
              saveToSecureStorage("accountStatus", data?.Status);
              setaccountStatusStatus(data?.Status);
            }
          }
        });
      }
    });

    const getInitialRoute = async () => {
      const data = await getFromSecureStorage("accountStatus");
      const token = await getFromSecureStorage("token");

      getMyStatus().then((res) => {
        if (res != null) {
          if (res.toUpperCase() == "VALID") {
            setaccountStatusStatus("Valid");
            setToken(token);
          } else if (res.toUpperCase() == "BLOCKED") {
            setaccountStatusStatus("Blocked");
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
  } else {
    return (
      <>
        <StatusBar backgroundColor="white" />
        <CustomToast />

        <TodoProvider>
          <Provider store={appStore.store}>
            <PersistGate loading={null} persistor={appStore.persistor}>
              <NavigationContainer>
                <AppNavigator
                  initialRoute={accountStatusStatus}
                  token={token}
                />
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
