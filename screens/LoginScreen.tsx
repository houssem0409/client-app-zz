import React from "react";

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
import { themeColors } from "../utils/Theme/Colors";
function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.ViewLogo}>
          <Image
            style={styles.Logo}
            source={require("./../assets/PizzaFactoryLogo.png")}
          />
        </View>
      </View>
      <View style={styles.content}>
        <AppTextInput 
        textAlignVertical="center"
        inputStyle={styles.textinput} 
        placeholder="Téléphone" />
      </View>
      <View style={styles.footer}>
        <View style={{ alignSelf: "center" }}>
          <AppText
            fontSize={16}
            fontWeigth={700}
            color={themeColors.DiscoverTextColor}
          >
            Discover as guest
          </AppText>
        </View>
        <View style={styles.btnStart}>
          <AppButton
            onPress={() => navigation.navigate("VerficationCode")}
            title={"Start"}
            color={themeColors.primaryColor}
            textColor={themeColors.TextColor}
            fontSize={20}
            fontWeigth={700}
            style={styles.button}
            width="49%"
          />
        </View>
      </View>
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
    height: "30%",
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
});
export default LoginScreen;
