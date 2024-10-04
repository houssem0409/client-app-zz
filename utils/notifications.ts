import { initializeApp } from "firebase/app";
import * as Notifications from "expo-notifications";
import { registerToNotifications } from "../services/User.service";
import { firebaseConfig } from "../config/firebaseConfig";
import { saveToSecureStorageData } from "./storage";

initializeApp(firebaseConfig);

export async function registerForPushNotificationsAsync() {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });

    const deviceToken =
      finalStatus === "granted"
        ? (await Notifications.getDevicePushTokenAsync()).data
        : "";

    return { deviceToken };
  } catch (error) {
    console.error("Error registering for push notifications:", error);
    return { deviceToken: "" };
  }
}
export function handleNavigation(firstTime, completed, currentStatusLocation, navigation) {
    if (firstTime) {
      navigation.navigate("OnboardingScreen");
    } else if (!completed) {
      navigation.navigate("IncompleteProfileScreen", { location: currentStatusLocation });
    } else {
      navigation.navigate("HomeScreen");
    }
  }
  

export function actionNotif({
  phoneNumber,
  setShowLoading,
  setNetworkError,
  setShowError,
  setErrorMessage,
  ENV_MODE,
  firstTime,
  completed,
  navigation,
  currentStatusLocation,
}) {
  registerForPushNotificationsAsync()
    .then((token) => {
      registerToNotifications({ deviceToken: token.deviceToken, phoneNumber })
        .then(async (response) => {
          if (response.status === 500) {
            setShowLoading(false);
            setNetworkError(true);
            return;
          }

          if (!response.success) {
            setShowError(true);
            setShowLoading(false);
            setErrorMessage(response.message);
            return;
          }

          if (ENV_MODE === "DEV") {
            // DEV mode logic for saving to secure storage
            await saveToSecureStorageData(response);
            handleNavigation(firstTime, completed, currentStatusLocation, navigation);
          }
        })
        .catch((error) => console.error("Notification registration error:", error));
    })
    .catch((error) => console.error("Push notification error:", error));
}
