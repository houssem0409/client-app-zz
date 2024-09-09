import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Modal, ActivityIndicator } from "react-native";
import { useSelector, useStore } from "react-redux";
import * as Notifications from "expo-notifications";
import * as FileSystem from "expo-file-system";
import Constants from "expo-constants";
import RNFS from "react-native-fs";
import socket from "../utils/socket/socket";
import * as navigationRef from "./../navigationRef";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import AutorisationScreen from "../screens/AutorisationScreen";
import TabNavigation from "./TabNavigation";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingScreen } from "../screens/SettingsScreen";
import { RootCommandeCycle, RootWallet } from "./InnerStackNavigation";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { doGetLocationAndUpdateStore, safeJsonParse } from "../utils";
import OnBoardingScreens from "../screens/OnBoardingScreens";
import { getAllActiveStores, getAllStores } from "../services/Store.service";
import {
  getPizzasPhotosUrls,
  getVersionCatalogue,
} from "../services/Pizza.service";
import { Store } from "redux";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import SplashScreenComponent from "../components/SplashScreen";

const Stack = createNativeStackNavigator();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

interface prop {
  initialRoute: string;
  token: string;
  setAppReady: any;
}

const AppNavigator = ({ initialRoute , setAppReady}: prop) => {
  const { networkError, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
  const store = useStore() as Store;

  const [isLoading, setIsLoading] = useState(true); // Add loading state

  const version = useSelector(
    (state: Storage) => state?.entities?.catalogueVersionSlice?.version
  );

  const doGetVersionCatalogue = async () => {
    try {
      const response = await getVersionCatalogue();

      if (response.status === 500) {
        setNetworkError(true);
        return;
      }

      if (!response?.success) {
        return;
      }

      // Check if all images are cached
      const allImagesCached = await areAllImagesCached();

      if (
        response.success &&
        (!allImagesCached || response?.content?.version !== version)
      ) {
        store.dispatch({
          type: "catalogueVersionSlice/setVersion",
          payload: { version: response?.content?.version },
        });

        await ImagesPizzaDownload(); // Wait for images to download
      }

      setIsLoading(false); // Caching complete, hide loader
    } catch (error) {
      console.log("error", error);
    }
  };

  const areAllImagesCached = async () => {
    try {
      const response = await getPizzasPhotosUrls();

      if (!response?.success) {
        return false;
      }

      const cachePromises = response.content.map(async (pizza) => {
        const fullUrl = `${Constants.expoConfig?.extra?.SERVER_URL}/photos/download${pizza?.url}`;
        const cachePath = `${RNFS.CachesDirectoryPath}/${fullUrl
          .split("/")
          .pop()}`;
        return await RNFS.exists(cachePath);
      });

      const cacheResults = await Promise.all(cachePromises);

      return cacheResults.every((exists) => exists);
    } catch (error) {
      console.log("Error checking image cache:", error);
      return false;
    }
  };

  const cacheImage = async (pizzaImageUrl) => {
    if (pizzaImageUrl) {
      const uri = await downloadAndCacheImage(pizzaImageUrl);
      return uri;
    }
  };

  const downloadAndCacheImage = async (imageUrl: any) => {
    const cachePath = `${RNFS.CachesDirectoryPath}/${imageUrl
      .split("/")
      .pop()}`;
    const fileExists = await RNFS.exists(cachePath);

    if (!fileExists) {
      try {
        await RNFS.downloadFile({
          fromUrl: imageUrl,
          toFile: cachePath,
        }).promise;
      } catch (error) {
        console.error("Error downloading image:", error);
      }
    }
    return cachePath;
  };

  const ImagesPizzaDownload = async () => {
    try {
      const response = await getPizzasPhotosUrls();

      if (response?.status === 500) {
        setNetworkError(true);
        return;
      }

      if (!response?.success) {
        return;
      }

      let pizzasArray = [];

      for (const pizza of response.content) {
        const fullUrl = `${Constants.expoConfig?.extra?.SERVER_URL}/photos/download${pizza?.url}`;

        pizzasArray.push({
          url: fullUrl,
          pizza: pizza?.pizza,
          uri: await cacheImage(fullUrl),
        });
      }

      store.dispatch({
        type: "pizzaPhotosSlice/setPizzaImages",
        payload: {
          pizzasImages: pizzasArray,
        },
      });
    } catch (error) {
      console.error("Error updating pizza images:", error);
    }
  };

  socket.on("ClientUpdate", async (data) => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");

    if (data?.phoneNumber === phoneNumber) {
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

  socket.on("PizzaStoreUpdate", (data) => {
    try {
      store.dispatch({
        type: "activeStoresSlice/setActiveStores",
        payload: { activeStores: data },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  });

  const trackOrder = (orderr: any) => {
    try {
      const order = { Order: orderr, Orderline: orderr.orderLine[0] };
      store.dispatch({
        type: "invoiceSlice/setInvoice",
        payload: { order },
      });
    } catch (error) {
      console.log("errorrrr ---------------", error);
    } finally {
      navigationRef.navigate("Commandes", "", {
        screen: "TrackingScreen",
        params: { fromWhere: "commandes" },
      });
    }
  };

  const stateStatus = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  useEffect(() => {
    Notifications.addNotificationResponseReceivedListener((response: any) => {
      const order = safeJsonParse(
        response.notification.request.trigger.remoteMessage.data.orderData
      );

      if (
        !Boolean(stateStatus) &&
        Boolean(
          response.notification.request.trigger.remoteMessage.data.orderData
        )
      ) {
        return;
      }
      trackOrder(order);
    });
  }, []);

  useEffect(() => {
    getAllActiveStores().then((response) => {
      if (response.status === 500) {
        return;
      }
      if (!response.success) {
        console.log(response.message);
        return;
      }
      if (response.success) {
        if (response.content?.length > 0) {
          try {
            store.dispatch({
              type: "activeStoresSlice/setActiveStores",
              payload: { activeStores: response.content },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
        }
      }
    });
  }, []);

  useEffect(() => {
    doGetVersionCatalogue();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {isLoading ? ( // Show loader while loading
      <SplashScreenComponent setAppReady={setAppReady} />
      ) : (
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
            name="OnBoardingScreens"
            component={OnBoardingScreens}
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
            name="DrawerNavigation"
            component={TabNavigation}
            options={{ headerShown: false }}
          />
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
      )}
    </View>
  );
};

export default AppNavigator;
