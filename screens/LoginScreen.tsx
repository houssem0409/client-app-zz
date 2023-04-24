import { Formik } from "formik";
import React, { useEffect, useState } from "react";

import { View, StyleSheet, ImageBackground } from "react-native";
import LoginForm from "../components/Profile/LoginForm";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector } from "react-redux";

function LoginScreen(): React.ReactElement {
  const [showLoading, setShowLoading] = useState<boolean>(false);

  const navigation: any = React.useContext(NavigationContext);

  const state = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const isFocused = useIsFocused();


  useEffect(() => {
    if (Boolean(state)) {

      navigation.navigate("DrawerNavigation");
    } else {

      navigation.navigate("Login");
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
      <KeyboardAwareScrollView
        contentContainerStyle={{
          justifyContent: "flex-end",
          flex: 1,
        }}
      >
        <View testID="loginContainer-test-id" style={styles.container}>
          <View testID="loginForm-test-id" style={{ height: "100%" }}>
            <LoginForm
              setShowLoading={setShowLoading}
              showLoading={showLoading}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
  },

  policy: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: "5%",
    bottom: 0,
  },
});
export default LoginScreen;
