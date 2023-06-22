import React, { useEffect, useState } from "react";

import { View, ImageBackground, KeyboardAvoidingView } from "react-native";
import LoginForm from "../components/Profile/LoginForm";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";
import * as Location from "expo-location";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";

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

  useEffect(() => {
    getLocation().then((response) => {
      if(response){
        setCurrentStatusLocation(true)
      }else{
        setCurrentStatusLocation(false)
      }
    })
    if (Boolean(state)) {
      navigation.navigate("DrawerNavigation");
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
