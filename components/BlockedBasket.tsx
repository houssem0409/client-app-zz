import { View, StyleSheet, Linking } from "react-native";
import AppText from "./Buttons/AppText";

import LottieView from "lottie-react-native";
import AppButton from "./Buttons/AppButton";
import { themeColors } from "../utils/Theme/Colors";
import envconf from "../envConf";
import React from "react";

const BlockedBasket = () => {
  const handleCallStore = () => {
    Linking.openURL(`tel:${envconf?.EXPO_PUBLIC_PIZZAIE_CONTACT}`);
  };
  return (
    <View>
      <View style={styles.container}>
        <AppText style={{ alignSelf: "center" }} fontSize={18}>
          Votre compte est bloquéee{" "}
        </AppText>
        <View style={styles.animationWrapper}>
          {/* Valider */}
          <LottieView
            source={require("./../assets/lottie-animations/blocked.json")}
            autoPlay
            loop
            style={{ alignSelf: "center" ,  height : "50%" , width : "50%" }}
          />
        </View>
        <AppButton
          testID="submit-button-test-id"
          onPress={() =>
            handleCallStore()
          }
          title={"Appeler nous"}
          color={themeColors.primaryColor}
          textColor={themeColors.TextColor}
          fontSize={20}
          fontWeigth="700"
          style={styles.commandercontainer}
          width="49%"
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  commandercontainer: {
    height: 50,
    width: "90%",
    borderRadius: 9,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.yellowGold,
  },
  container: {
    height: "100%",
    width: "100%",
  },
  animationWrapper: {
    height: "40%",
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
  },
});

export default BlockedBasket;
