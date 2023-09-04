import { ImageBackground, Pressable, View, StyleSheet } from "react-native";
import AppText from "./Buttons/AppText";
import React from "react";

const FirstOnBoarding = ({ doSkip }) => {
  return (
    <ImageBackground
      resizeMode="cover"
      style={styles.imageBackground}
      source={require("./../assets/onBoardingImages/onboarding01.png")}
    >
      <View style={styles.skipContainer}>
        <Pressable onPress={() => doSkip()}>
          <AppText color="#ffffff" style={styles.skipText}>
            Skip
          </AppText>
        </Pressable>
      </View>
      <View style={styles.titleContainer}>
        <AppText fontWeight={700} style={styles.title} color="#fff">
          Personaliser Votre pizza
        </AppText>
      </View>
      <View style={styles.emptyView}></View>
      <View style={styles.descriptionContainer}>
        <View style={styles.descriptionTextContainer}>
          <AppText fontWeight={500} style={styles.descriptionText}>
            Personaliser votre pizza avec nos ingrédients frais et soigneusement sélectionnés.
          </AppText>
          <AppText fontWeight={500} style={styles.descriptionText}>
            Et découvrez une expérience gustative exceptionnelle.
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
    justifyContent: "center",
  },
  descriptionTextContainer: {
    width: "80%",
  },
  descriptionText: {
    fontSize: 13,
    textAlign: "center",
    width: "100%",
    marginBottom: 5,
  },
});

export default FirstOnBoarding;
