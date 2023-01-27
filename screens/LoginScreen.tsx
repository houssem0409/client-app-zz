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
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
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
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { ScrollView } from "react-native-gesture-handler";

function LoginScreen() {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={styles.container}>
      <View style={{height : "92%"}}>
        <LoginForm setShowLoading={setShowLoading} showLoading={showLoading} />
      </View>
      <View
            style={{ borderBottomColor: "#A2A2A2", borderBottomWidth: 2 }}
          />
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

  policy: {
    height: "8%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems : "center"
  },

 
});
export default LoginScreen;
