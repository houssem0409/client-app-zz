import React, { useEffect, useState } from "react";

import { View, ImageBackground, KeyboardAvoidingView, Platform, PermissionsAndroid } from "react-native";
import LoginForm from "../components/Profile/LoginForm";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";
import * as Location from "expo-location";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { check, PERMISSIONS, RESULTS } from "react-native-permissions";

function LoginScreen(): React.ReactElement {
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

  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return false;
    } else {
      return true;
    }
  }
  const checkLocationPermission = async () => {
    let permissionStatus ;
  
    if (Platform.OS === 'android') {
      permissionStatus = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
    } else if (Platform.OS === 'ios') {
      permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    }
  
    if (permissionStatus === RESULTS.GRANTED) {
      console.log('Location permission granted');
      setCurrentStatusLocation(true)

    } else {
      console.log('Location permission not granted');
      setCurrentStatusLocation(false)

    }
  };

  useEffect(() => {
    checkLocationPermission()
    // getLocation().then((response) => {
    //   if(response){
    //     setCurrentStatusLocation(true)
    //   }else{
    //     setCurrentStatusLocation(false)
    //   }
    // })
    if (Boolean(state)) {
      navigation.navigate("DrawerNavigation", {screen : "Home"});
    }
  }, [state, isFocused]);
  return (
    <ImageBackground
      resizeMode="cover"
      style={{
        justifyContent: "center",
        flex: 1,
        height: "100%",
      }}
      source={require("./../assets/BackgroundImage.png")}
    >
      <KeyboardAvoidingView behavior="padding" testID="loginContainer-test-id">
        <View testID="loginForm-test-id">
          <LoginForm
            setShowLoading={setShowLoading}
            showLoading={showLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

export default LoginScreen;
