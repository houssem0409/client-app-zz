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
  const [modalPermission, setModalPermission] = useState<boolean>(false);
  const { setSellingType } = React.useContext(AppContext) as AppContextType;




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
            notificationPermission={null}
            setShowLoading={setShowLoading}
            showLoading={showLoading}
            setModalPermission={setModalPermission}
          />
        </View>
      </KeyboardAvoidingView>

    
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
