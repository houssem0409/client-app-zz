import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import { VerficationCodeScreen } from "../screens/VerficationCodeScreen";
import ConfirmCode from "../components/ConfirmCode";
import ProfileForm from "../components/Profile/ProfileForm";
import AutorisationScreen from "../screens/AutorisationScreen";
// import DrawerNavigation from "./DrawerNavigation";
import TabNavigation from "./TabNavigation";
import socket from "../utils/socket/socket";
import { useStore } from "react-redux";
import * as navigationRef from "./../navigationRef";
import { Audio } from 'expo-av';
import * as TaskManager from "expo-task-manager";

import { Store } from "redux";
import { ProfileEditScreen } from "../screens/ProfileEditScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SettingScreen } from "../screens/SettingsScreen";
import { RootCommandeCycle, RootWallet } from "./InnerStackNavigation";
import { CommandesScreen } from "../screens/CommandesScreen";
import { Linking, Modal, View } from "react-native";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import React, { useEffect, useRef, useState } from "react";
import { NavigationContext } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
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
const AppNavigator = ({ initialRoute, token }: prop) => {
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;
  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const notificationListener = useRef();
  const responseListener = useRef();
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
  //

  // useEffect(() => {
  //   Notifications.addNotificationReceivedListener(async (notification) => {
  //     const data: any = await notification;
  //     console.log("data", data.request.trigger.remoteMessage.notification.body);
  //   });
  // }, []);
  const playNotificationSound = async () => {
    try {
      const soundObject = new Audio.Sound();
      await soundObject.loadAsync(require('./../assets/sound/tortiou2.mp3'));
      await soundObject.playAsync();
      // Remember to unload the sound when you're done to release resources
      // await soundObject.unloadAsync();
    } catch (error) {
      // Handle error if sound cannot be played
      console.error('Error playing notification sound:', error);
    }
  };

  function handleNotification(notification) {
    console.log('Notification received:', notification);
  
    // Extract the link from the notification payload
    const link = notification.data.clickAction;
  
    // Handle the onPress action
    if (link) {
      Linking.openURL(link);
    }
  }
  useEffect(() => {
    // Notifications.
  
    Notifications.addNotificationReceivedListener((notification: any) => {
      console.log(notification);
        playNotificationSound()

     
      console.log(
        "data0",
        notification.request.trigger.remoteMessage
      );
      Linking.openURL(notification.request.trigger.remoteMessage.data.clickAction)
      // handleNotification(notification.request.trigger.remoteMessage)
      // console.log(
      //   "data",
      //   notification.request.trigger.remoteMessage.notification.body
      // );
      // navigationRef.navigate("Commandes", "TrackingScreen", {});
    });

    return () => {
      if (notificationListener.current) {
        Notifications.removeNotificationSubscription(
          notificationListener.current
        );
      }

      if (responseListener.current) {
        Notifications.removeNotificationSubscription(responseListener.current);
      }
    };
  }, []);

  // useEffect(() => {
  //   const notificationListener = Notifications.addNotificationReceivedListener((notification) => {
  //     const { title, body } = notification.request.content;
  //     // Update your app's UI with the received notification content (title and body)
  //     console.log('Foreground notification received:', title, body);
  //   });

  //   return () => {
  //     Notifications.removeNotificationSubscription(notificationListener);
  //   };
  // }, []);
  const BACKGROUND_NOTIFICATION_TASK = "BACKGROUND-NOTIFICATION-TASK";

  TaskManager.defineTask(
    BACKGROUND_NOTIFICATION_TASK,
    ({ data, error, executionInfo }: any) => {
      console.log("hhhhhhhhhhh dta => " , data);
      navigationRef.navigate("Commandes", {});


      // Do something with the notification data
    }
  );

  Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK);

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
        {/* <Stack.Screen
        name="TabNavigation"
        component={TabNavigation}
        options={{ headerShown: false }}
      /> */}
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
