import React from "react";
import { View, StyleSheet, ImageBackground, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../components/Buttons/AppText";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { useSelector } from "react-redux";
import * as Location from "expo-location";
import Swiper from "react-native-swiper";

function OnBoardingScreens(): React.ReactElement {
  const navigation: any = React.useContext(NavigationContext);
  const completed = useSelector(
    (state: Storage) => state.entities.completedProfileSlice.completed
  );
  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return false;
    } else {
      return true;
    }
  }

  const doSkip = () => {
    getLocation().then((response) => {
      if (!response) {
        navigation.navigate("Autorisation");
      } else if (!completed) {
        navigation.navigate("Register");
      } else {
        navigation.navigate("DrawerNavigation");
      }
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <Swiper
        activeDotColor="green"
        loop={false}
        activeDot={
          <View
            style={{
              height: 10,
              width: 40,
              backgroundColor: "green",
              borderRadius: 20,
            }}
          ></View>
        }
      >
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding01.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Personaliser Votre pizza
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{
                alignItems: "center",
                width: "100%",
                height: "50%",
                justifyContent: "center",
              }}
            >
              <AppText
                fontSize={13}
                fontWeight={500}
                style={{ textAlign: "center", width: "80%" }}
              >
                Personaliser votre pizza avec nos ingrédiants frais et
                soigneusement sélectionnés.
              </AppText>
              <AppText
                fontSize={13}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                }}
              >
                Et découvrez une expérience gustative exceptionnelle.
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding02.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Payer via l'application
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Utilisez notre fonctionnalité d'achat {"<<In-App>>"}.
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                Simplifiez vos paiements et profitez d'une intégration
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                fluide et de transactions sécurisées
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding03.png")}
        >
          <View
            style={{
              height: "10%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                Skip
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
              paddingVertical: 10,
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Livraison Ultra-rapide
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Utilisez notre fonctionnalité d'achat {"<<In-App>>"}.
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                Simplifiez vos paiements et profitez d'une intégration
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                fluide et de transactions sécurisées
              </AppText>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          resizeMode="cover"
          style={{
            flex: 1,
            height: "100%",
          }}
          source={require("./../assets/onBoardingImages/onboarding04.png")}
        >
          <View
            style={{
              height: "8%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              paddingHorizontal: 10,
            }}
          >
            <Pressable onPress={() => doSkip()}>
              <AppText
                color="#ffffff"
                style={{ textDecorationLine: "underline" }}
              >
                démarrer
              </AppText>
            </Pressable>
          </View>
          <View
            style={{
              height: "20%",
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <AppText
              color="#ffff"
              fontSize={42}
              fontWeight={700}
              style={{ textAlign: "center" }}
            >
              Collectez votre pizza sur place
            </AppText>
          </View>
          <View style={{ height: "50%" }}></View>
          <View style={{ height: "20%" }}>
            <View
              style={{ alignItems: "center", width: "100%", height: "50%" }}
            >
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{ textAlign: "center", width: "90%", marginBottom: 5 }}
              >
                Commandez en ligne , récupérez votre pizza
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                et régalez-vous avec une qualité exceptionnelle,
              </AppText>
              <AppText
                fontSize={14}
                fontWeight={500}
                style={{
                  textAlign: "center",
                  width: "100%",
                  marginBottom: 5,
                }}
              >
                le tout sans perdre de temps
              </AppText>
            </View>
          </View>
        </ImageBackground>
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({});

export default OnBoardingScreens;
