import React, { useContext, useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Modal, PermissionsAndroid, Platform, View } from "react-native";
import { useSelector, useStore } from "react-redux";
import * as Notifications from "expo-notifications";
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
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { checkLocationServices, safeJsonParse } from "../utils";
import OnBoardingScreens from "../screens/OnBoardingScreens";

import { Store } from "redux";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getProfileInfo } from "../services/User.service";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import DeleteAccount from "../screens/DeleteAccount";
import { getVersion } from "react-native-device-info";
import AppUpdateChecker from "../components/modals/AppUpdateChecker";
import ReviewModal from "../components/modals/ReviewModal";
import { API } from "../config/baseApi";
import { OrderStatus } from "../utils/interfaces/OrdersStatus";
import FeedSuccessModal from "../components/modals/FeedSuccessModal";
import { AppState } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import * as Updates from "expo-updates";
import useLocationWatcher from "../utils/useLocationWatcher";
import { Text, Button, Alert } from "react-native";
import * as Location from "expo-location";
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

const AppNavigator = ({ initialRoute, setAppReady }: prop) => {
  const [currentVersionState, setCurrentVersionState] = React.useState(null);
  const [updatePromptVisible, setUpdatePromptVisible] = React.useState(false);
  const [openModalFeedBack, setOpenModalFeedBack] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [feedSuccess, setFeedSuccess] = useState(false);
  const {
    networkError,
    setNetworkError,
    displayReview,
    setDisplayReview,
    setOrderIdToReview,
    orderIdToReview,
  } = React.useContext(AppContext) as AppContextType;
  const store = useStore() as Store;
  const [showModal, setShowModal] = useState(false);

  const doGetProfile = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    if (!token) {
      return;
    }
    if (phoneNumber) {
      getProfileInfo(phoneNumber, token)
        .then((response: any) => {
          if (response?.status == 500) {
            setNetworkError(true);
            return;
          }
          if (!response.success) {
            return;
          }
          if (response.success) {
            try {
              store.dispatch({
                type: "accountStatusSlice/setStatus",
                payload: { status: response?.content?.client?.Status },
              });
            } catch (error) {
              console.log("errorrrr ------", error);
            }
          }
        })
        .catch((error: any) => {
          console.log(error);
        });
    }
  };

  useEffect(() => {
    doGetProfile();
  }, []);

  useEffect(() => {
    socket.on("ClientUpdate", handleClientUpdate);
    socket.on("PizzaStoreUpdate", handlePizzaStoreUpdate);

    return () => {
      socket.off("ClientUpdate", handleClientUpdate);
      socket.off("PizzaStoreUpdate", handlePizzaStoreUpdate);
    };
  }, []);

  const handleClientUpdate = async (data) => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    if (data?.phoneNumber === phoneNumber) {
      store.dispatch({
        type: "accountStatusSlice/setStatus",
        payload: { status: data?.Status },
      });
    }
  };

  const handlePizzaStoreUpdate = async (data: any) => {
    const country = await getFromSecureStorage("country");

    store.dispatch({
      type: "activeStoresSlice/setActiveStores",
      payload: { activeStores: data, country: country },
    });
  };
  const trackOrder = (orderr: any) => {
    try {
      const order = { Order: orderr, Orderline: orderr?.orderLine?.[0] };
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
    if (!Notifications?.addNotificationResponseReceivedListener) {
      console.warn("Notifications module is not properly set up.");
      return;
    }

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response: any) => {
        const order = safeJsonParse(
          response?.notification?.request?.trigger?.remoteMessage?.data
            ?.orderData
        );

        if (
          !stateStatus ||
          !response?.notification?.request?.trigger?.remoteMessage?.data
            ?.orderData
        ) {
          return;
        }

        trackOrder(order);
      }
    );

    return () => {
      subscription?.remove?.();
    };
  }, []);

  const checkForUpdate = async () => {
    try {
      const response = await fetch(`${API}/Client/VersionCodes`);
      const res = await response.json();
      console.log(res);

      const currentVersion = getVersion();
      setCurrentVersionState(currentVersion);
      console.log(currentVersion);

      // Determine the platform-specific version
      const latestVersion =
        Platform.OS === "ios"
          ? res.content.latestVersionIos
          : res.content.latestVersion;

      console.log(latestVersion);

      if (currentVersion !== latestVersion && res.content.forceUpdate) {
        if (!updatePromptVisible) {
          setUpdatePromptVisible(true); // Show the update prompt
        }
      } else {
        setUpdatePromptVisible(false); // Hide the update prompt
      }
    } catch (error) {
      console.log("Error checking for update:", error);
    }
  };
  useEffect(() => {
    checkForUpdate();
  }, []);

  const OrderUpdate = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");

    if (phoneNumber) {
      socket.on("OrderStatusHistoryUpdate", (data) => {
        if (phoneNumber == data?.phoneNumber) {
          if (data.status && data.status.length > 0) {
            const lastStatus = data.status[data.status.length - 1];

            if (
              lastStatus.status === OrderStatus.DELIVERED ||
              lastStatus.status === OrderStatus.TAKEN
            ) {
              setOrderIdToReview(data?.orderId);
              setDisplayReview(true);
            } else {
              console.log("Last order status is not delivered or taken.");
            }
          } else {
            console.log("No status history available in the data.");
          }
        }
      });
    } else {
      console.log("No phone number found in secure storage.");
    }
  };

  useEffect(() => {
    OrderUpdate();
  }, []);

  const onClose = () => {
    setDisplayReview(false);
    setOpenModalFeedBack(false);
    setFeedSuccess(true);
  };

  const handleCloseModalSuccess = () => {
    setFeedSuccess(false);
  };
  const appState = React.useRef(AppState.currentState);
  const isReloading = React.useRef(false); // Prevent multiple reloads
  const { setIsBackground, isBackground } = useContext(AppContext);

  const requestPermission = async () => {
    try {
      setIsBackground(true); // Mark permission request as active

      if (Platform.OS === "android") {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
      } else {
        // iOS permission handling (if needed)
      }
    } catch (error) {
      console.error("Permission request failed:", error);
    } finally {
      setIsBackground(false); // Reset after permission request
    }
  };
  useEffect(() => {
    setIsBackground(false);
  }, [isBackground]);
  const navigation: any = React.useContext(NavigationContext);

  // useEffect(() => {
  //   const handleAppStateChange = async (nextAppState) => {
  //     console.log(`AppState changed: ${appState.current} -> ${nextAppState}`);
  //     console.log("isBack =========>", isBackground);

  //     // Avoid reload if a permission request caused the transition
  //     if (isBackground) {
  //       console.log("Skipping reload due to permission request.");
  //       appState.current = nextAppState;
  //       return;
  //     }

  //     // Reload only when transitioning from background to active
  //     if (appState.current === "background" && nextAppState === "active") {
  //       console.log("App is coming to the foreground pppppppp!");

  //       if (!isReloading.current) {
  //         isReloading.current = true; // Prevent further reloads
  //         console.log("uuuuuuuuuuuu");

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

  //   const subscription = AppState.addEventListener(
  //     "change",
  //     handleAppStateChange
  //   );

  //   return () => {
  //     subscription.remove();
  //   };
  // }, [isBackground]);

  useEffect(() => {
    if (stateStatus) {
      const interval = setInterval(async () => {
        console.log("Checking for app updates...");

        // Example condition to trigger reload
        if (AppState.currentState == "background") {
          try {
            await Updates.reloadAsync(); // Reload the app
          } catch (error) {
            console.error("Failed to reload app:", error);
          }
        }
      }, 2000); // Check every 5 seconds
      return () => clearInterval(interval); // Cleanup interval on unmount
    }
  }, []);



  return (
    <>
      <View style={{ flex: 1 }}>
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
          <Stack.Screen
            name="DeleteAccount"
            component={DeleteAccount}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </View>
      <Modal
        visible={networkError}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <ModalNotificationHors
          setShowModal={setShowModal}
          title={"Erreur de connexion!"}
          message={"Vérifier votre connexion ou réssayer plus tard  "}
        />
      </Modal>
      <Modal
        visible={updatePromptVisible}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <AppUpdateChecker />
      </Modal>
      <Modal
        visible={displayReview}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <ReviewModal onClose={onClose} orderId={orderIdToReview} />
      </Modal>
      <Modal
        visible={feedSuccess}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <FeedSuccessModal
          visible={feedSuccess}
          onClose={handleCloseModalSuccess}
        />
      </Modal>
    </>
  );
};

export default AppNavigator;
