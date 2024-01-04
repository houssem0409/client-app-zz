import { ImageBackground, Pressable, View, StyleSheet } from "react-native";
import AppText from "./Buttons/AppText";
import React from "react";

const SecondOnBoarding = ({ doSkip }) => {
  return (
    <ImageBackground
      resizeMode="cover"
      style={styles.imageBackground}
      source={require("./../assets/onBoardingImages/onboarding02.png")}
    >
      <View style={styles.skipContainer}>
        <Pressable onPress={() => doSkip()}>
          <AppText color="#ffffff" style={styles.skipText}>
            Skip
          </AppText>
        </Pressable>
      </View>
      <View style={styles.titleContainer}>
        <AppText fontWeight={700} color="#fff" style={styles.title}>
          Payer via l'application
        </AppText>
      </View>
      <View style={styles.emptyView}></View>
      <View style={styles.descriptionContainer}>
        <View style={styles.descriptionTextContainer}>
          <AppText fontWeight={500} style={styles.descriptionText}>
            Utilisez notre fonctionnalité d'achat {"<<In-App>>"}.
          </AppText>
          <AppText fontWeight={500} style={styles.descriptionText}>
            Simplifiez vos paiements et profitez d'une intégration fluide et de
            transactions sécurisées.
          </AppText>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
    height: "100%",
  },
  skipContainer: {
    height: "10%",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: 10,
  },
  skipText: {
    color: "#ffffff",
    textDecorationLine: "underline",
  },
  titleContainer: {
    height: "20%",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingVertical: 10,
  },
  title: {
    color: "#ffff",
    fontSize: 42,
    textAlign: "center",
  },
  emptyView: {
    height: "50%",
  },
  descriptionContainer: {
    height: "20%",
    alignItems: "center",
    width: "100%",
  },
  descriptionTextContainer: {
    width: "90%",
  },
  descriptionText: {
    fontSize: 14,
    textAlign: "center",
    width: "100%",
    marginBottom: 5,
  },
});

export default SecondOnBoarding;
