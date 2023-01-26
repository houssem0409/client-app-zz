import { Formik } from "formik";
import React, { useEffect, useState } from "react";

import {
  View,
  StyleSheet,
  Text,
  Button,
  TextInput,
  Image,
  Pressable,
} from "react-native";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import { postPhoneNumber } from "../services/User.service";
import { themeColors } from "../utils/Theme/Colors";
import { loginPhoneNumberValidation } from "../utils/Validation";
import Spinner from "react-native-loading-spinner-overlay";
import { NavigationContext } from "@react-navigation/native";
import LoginForm from "../components/Profile/LoginForm";

function LoginScreen() {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={styles.container}>


    <LoginForm setShowLoading={setShowLoading} showLoading={showLoading}/>

      <View style={{ borderBottomColor: "#A2A2A2", borderBottomWidth: 2 }} />
      <View style={styles.policy}>
        <AppText>Terms of use</AppText>
        <AppText>Privacy Policy</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "white",
  },
  header: {
    width: "100%",
    height: "30%",
    justifyContent: "flex-end",
  },
  content: {
    width: "100%",
    height: "25%",
    justifyContent: "center",
  },
  footer: {
    width: "100%",
    height: "33%",
    justifyContent: "space-evenly",
  },
  btnStart: {},
  text: {
    fontSize: 16,
    fontFamily: "serif",
    alignSelf: "flex-end",
    color: "#A1A1A1",
    lineHeight: 24,
  },
  textinput: {
    borderStyle: "solid",
    borderColor: "#A3A3A3",
    borderRadius: 5,
    borderWidth: 2,
    height: 40,
    width: "70%",
    alignSelf: "center",
    padding: 5,
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 180,
    width: 180,
    resizeMode: "contain",
  },
  textButton: {
    color: "black",
    alignSelf: "center",
    fontSize: 20,
    fontWeight: "700",
  },
  button: {
    justifyContent: "center",
    backgroundColor: "#F9D9B0",
    height: 40,
    width: "70%",
    alignSelf: "center",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 5,
    color: "black",
    alignItems: "center",
  },
  policy: {
    height: 17.5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 12,
  },
  ViewLogo: {
    justifyContent: "flex-end",
    alignSelf: "center",
    height: 180,
    width: 180,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
export default LoginScreen;
