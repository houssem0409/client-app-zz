import React, { useEffect } from "react";
import { View, StyleSheet, Text, Image, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

function AutorisationScreen() {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View testID="container-test-id" style={styles.container}>
      <View style={styles.header}>
        <View>
          <Image
            style={styles.Logo}
            source={require("./../assets/PizzaFactoryLogo.png")}
          />
        </View>
      </View>
      <View testID="body-test-id" style={styles.boddy}>
        <View>
          <Image
            style={styles.localisation}
            source={require("./../assets/localisation.png")}
          />
        </View>
        <View style={[styles.autorisationview]}>
          <AppText fontSize={14} fontWeight={700}>
            Allow ZZ to access your location
          </AppText>
          <AppButton
            testID="autorisation-btn-test-id"
            onPress={() => navigation.navigate("Register")}
            title={"Autorisation"}
            color={themeColors.btnGreen}
            textColor={themeColors.whiteColor}
            fontSize={20}
            fontWeigth={700}
            style={styles.button}
            width="49%"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  header: {
    height: "20%",
    display: "flex",
    flexDirection: "row",
  },
  boddy: {
    height: "75%",
    width: "100%",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 80,
    width: 80,
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  textview: {
    display: "flex",
    justifyContent: "flex-start",
    alignSelf: "center",
    marginRight: 15,
  },
  localisation: {
    justifyContent: "center",
    alignSelf: "center",
    height: 150,
    width: 150,
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  autorisationview: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  textButton: {
    color: "black",
    alignSelf: "center",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 24,
  },
  button: {
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    borderColor : themeColors.btnGreen,
    height: 40,
    width: "70%",
    alignSelf: "center",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 5,
    color: "black",
    marginTop: 30,
    alignItems: "center",
  },
});

export default AutorisationScreen;
