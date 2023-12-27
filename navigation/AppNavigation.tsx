import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import ProfileForm from "../components/Profile/ProfileForm";
import AutorisationScreen from "../screens/AutorisationScreen";
import TabNavigation from "./TabNavigation";
import socket from "../utils/socket/socket";
import { useSelector, useStore } from "react-redux";
import * as navigationRef from "./../navigationRef";

import { Store } from "redux";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingScreen } from "../screens/SettingsScreen";
import { RootCommandeCycle, RootWallet } from "./InnerStackNavigation";
import { Modal, View } from "react-native";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import React, { useEffect } from "react";
import * as Notifications from "expo-notifications";
import { safeJsonParse } from "../utils";
import OnBoardingScreens from "../screens/OnBoardingScreens";
import { getAllStores } from "../services/Store.service";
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
}
const AppNavigator = ({ initialRoute }: prop) => {
  const { networkError, setNetworkError } = React.useContext(
    AppContext
  ) as AppContextType;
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
  socket.on("PizzaStoreUpdate", (data) => {
    
    if (data.length > 0) {
      try {
        store.dispatch({
          type: "activeStoresSlice/setActiveStores",
          payload: { activeStores: data },
        });
      } catch (error) {
        console.log("error redux store", error);
      }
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
    (state: Storage) => state.entities.accountStatusSlice.status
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
    // getAllStores().then((response) => {
    //   if (response.status === 500) {
    //     return;
    //   }
    //   if (!response.success) {
    //     console.log(response.message);
    //     return;
    //   }
    //   if (response.success) {
    //     const data = response.content.map((item) => ({
    //       id: item.store.id,
    //       name: item.store.name,
    //       active: item.store.active,
    //     }));

    //     if (data.length > 0) {
    //       try {
    //         store.dispatch({
    //           type: "activeStoresSlice/setActiveStores",
    //           payload: { activeStores: data },
    //         });
    //       } catch (error) {
    //         console.log("error redux store", error);
    //       }
    //     }
    //   }
    // });
  }, []);

  return (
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
          name="ProfileForm"
          component={ProfileForm}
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
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
      </View>
    </View>
  );
};
export default AppNavigator;
