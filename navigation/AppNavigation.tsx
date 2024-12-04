import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Modal, View } from "react-native";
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
import { safeJsonParse } from "../utils";
import OnBoardingScreens from "../screens/OnBoardingScreens";
import { getAllActiveStores } from "../services/Store.service";

import { Store } from "redux";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getProfileInfo } from "../services/User.service";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import DeleteAccount from "../screens/DeleteAccount";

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
  const { networkError, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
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

  const handlePizzaStoreUpdate = (data: any) => {
    store.dispatch({
      type: "activeStoresSlice/setActiveStores",
      payload: { activeStores: data },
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

    // Cleanup the listener when the component unmounts
    return () => {
      subscription?.remove?.();
    };
  }, []);
  useEffect(() => {
    getAllActiveStores()
      .then((response) => {
        if (response?.status === 500) {
          return;
        }
        if (!response?.success) {
          console.log(response.message);
          return;
        }
        if (response.success) {
          try {
            store.dispatch({
              type: "activeStoresSlice/setActiveStores",
              payload: { activeStores: response.content },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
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
    </>
  );
};

export default AppNavigator;
