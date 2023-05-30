import React, { useEffect, useState } from "react";

import {
  View,
  ImageBackground,
  KeyboardAvoidingView,
} from "react-native";
import LoginForm from "../components/Profile/LoginForm";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";

function LoginScreen(): React.ReactElement {
  const [showLoading, setShowLoading] = useState<boolean>(false);
//just to rebuild
  const navigation: any = React.useContext(NavigationContext);

  const state = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const isFocused = useIsFocused();
  
  useEffect(() => {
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
