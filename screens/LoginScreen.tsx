import { Formik } from "formik";
import React, { useEffect, useState } from "react";

import { View, StyleSheet, ImageBackground } from "react-native";
import AppText from "../components/Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import LoginForm from "../components/Profile/LoginForm";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";

function LoginScreen(): React.ReactElement {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);
  const getPhone = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };
  useEffect(() => {
    getPhone().then((response) => {
      console.log("====================================");
      console.log("response !!!", response);
      console.log("====================================");
    });
  });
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
          <View testID="loginForm-test-id" style={{ height: "95%" }}>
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
