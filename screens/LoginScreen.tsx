import { Formik } from "formik";
import React, { useEffect, useState } from "react";

import { View, StyleSheet, ImageBackground } from "react-native";
import AppText from "../components/Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import LoginForm from "../components/Profile/LoginForm";
import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";

function LoginScreen() {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);

  

  return (
    <ImageBackground
    resizeMode="cover"
    style={{
      flex: 1,
      justifyContent: "center",
    }}
    source={require("./../assets/BackgroundImage.png")}
    >

    <View testID="loginContainer-test-id" style={styles.container}>
      <View testID="loginForm-test-id" style={{ height: "92%" }}>
        <LoginForm setShowLoading={setShowLoading} showLoading={showLoading} />
      </View>
      <View style={{ borderBottomColor: "#A2A2A2", borderBottomWidth: 2 }} />
      <View testID="terms-policy-test-id" style={styles.policy}>
        <AppText>Terms of use</AppText>
        <AppText>Privacy Policy</AppText>
      </View>
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
  },

  policy: {
    height: "8%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
});
export default LoginScreen;
