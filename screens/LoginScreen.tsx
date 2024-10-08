import React, { useEffect, useState } from "react";

import {
  View,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  PermissionsAndroid,
  Linking,
  Modal,
  StyleSheet,
} from "react-native";
import LoginForm from "../components/Profile/LoginForm";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
// import { check, PERMISSIONS, RESULTS } from "react-native-permissions";
import * as Notifications from "expo-notifications";
import NotificationPermission from "../components/modals/NotificationPermission";

function LoginScreen(): React.ReactElement {
  const [notificationPermission, setNotificationPermission] = useState(null);
  const [modalPermission, setModalPermission] = useState<boolean>(false);
  const { setSellingType } = React.useContext(AppContext) as AppContextType;
  useEffect(() => {
    // Check existing notification permissions when the component mounts
    if (notificationPermission == "granted") {
      setModalPermission(false);
    } else {
      setModalPermission(true);
    }
    checkNotificationPermission();
  }, []);

  const checkNotificationPermission = async () => {
    const settings = await Notifications.getPermissionsAsync();
    setNotificationPermission(settings.status);
  };

  const requestNotificationPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setNotificationPermission(status);
    if (status == "granted") {
      setModalPermission(false);
    } else {
      openAppSettings();
    }
  };

  const openAppSettings = () => {
    Linking.openSettings();
  };

  /*********************************************************************** */
  const [showLoading, setShowLoading] = useState<boolean>(false);
  //just to rebuild
  const navigation: any = React.useContext(NavigationContext);
  const { setCurrentStatusLocation } = React.useContext(
    AppContext
  ) as AppContextType;
  const state = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const isFocused = useIsFocused();

  const checkLocationPermission = async () => {
    let permissionStatus;

    if (Platform.OS === "android") {
      permissionStatus = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
    } else if (Platform.OS === "ios") {
      // permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    }

    // if (permissionStatus === RESULTS.GRANTED) {
    //   console.log("Location permission granted");
    //   setCurrentStatusLocation(true);
    // } else {
    //   console.log("Location permission not granted");
    //   setCurrentStatusLocation(false);
    // }
  };

  useEffect(() => {
    setSellingType("delivery");
    checkLocationPermission();

    if (Boolean(state)) {
      navigation.navigate("DrawerNavigation", { screen: "Home" });
    }
  }, [state, isFocused]);
  return (
    <ImageBackground
      resizeMode="cover"
      style={styles.imgBgStyle}
      source={require("./../assets/BackgroundImage.png")}
    >
      <KeyboardAvoidingView behavior="padding" testID="loginContainer-test-id">
        <View testID="loginForm-test-id">
          <LoginForm
            notificationPermission={notificationPermission}
            setShowLoading={setShowLoading}
            showLoading={showLoading}
            setModalPermission={setModalPermission}
          />
        </View>
      </KeyboardAvoidingView>

      <Modal
        visible={modalPermission}
        transparent={true}
        animationType="fade"
        style={{ padding: 10 }}
      >
        <NotificationPermission
          openAppSettings={requestNotificationPermission}
          setModalPermission={setModalPermission}
        />
      </Modal>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  imgBgStyle: {
    justifyContent: "center",
    flex: 1,
    height: "100%",
  },
});

export default LoginScreen;
