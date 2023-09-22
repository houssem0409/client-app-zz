import React from "react";
import { ImageBackground, Pressable, View, StyleSheet } from "react-native";
import AppText from "./Buttons/AppText";

const ThirdOnBoarding = ({ doSkip }) => {
  return (
    <ImageBackground
      resizeMode="cover"
      style={styles.container}
      source={require("./../assets/onBoardingImages/onboarding03.png")}
    >
      <View style={styles.skipContainer}>
        <Pressable onPress={() => doSkip()}>
          <AppText color="#ffffff" style={styles.skipText}>
            Skip
          </AppText>
        </Pressable>
      </View>
      <View style={styles.titleContainer}>
        <AppText style={styles.title} color="#fff">
          Livraison Ultra-rapide
        </AppText>
      </View>
      <View style={styles.emptySpace}></View>
      <View style={styles.descriptionContainer}>
        <View style={styles.descriptionTextContainer}>
          <AppText fontSize={12} fontWeight={500} style={styles.descriptionText}>
            Recevez chez vous nos pizzas chaudes en un temps
          </AppText>
          <AppText  fontSize={12} fontWeight={500} style={styles.descriptionText}> record grâce à notre service de livraison rapide.</AppText>
          <AppText  fontSize={12} fontWeight={500} style={styles.descriptionText}>
            Savourez l'équilibre parfait entre rapidité et qualité.{" "}
          </AppText>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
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
    fontWeight: "700",
    textAlign: "center",
  },
  emptySpace: {
    flex: 1,
  },
  descriptionContainer: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  descriptionTextContainer: {
    width: "90%",
    marginBottom: 5,
  },
  descriptionText: {
    textAlign: "center",
    width: "100%",
    marginBottom: 5,
  },
});

export default ThirdOnBoarding;
