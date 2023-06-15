import React from "react";
import { View, StyleSheet, ImageBackground, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../components/Buttons/AppText";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { useSelector } from "react-redux";
import * as Location from "expo-location";

function OnBoardingSecondScreen(): React.ReactElement {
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
            Personaliser Votre pizza
          </AppText>
        </View>
        <View style={{ height: "50%" }}></View>
        <View style={{ height: "20%" }}>
          <View style={{ alignItems: "center", width: "100%" }}>
            <AppText
              fontSize={14}
              fontWeight={500}
              style={{ textAlign: "center", width: "90%" }}
            >
              Personaliser votre pizza avec nos ingrédiants frais et
              soigneusement sélectionnés.
            </AppText>
            <AppText
              fontSize={14}
              fontWeight={500}
              style={{
                textAlign: "center",
                width: "100%",
              }}
            >
              Et découvrez une expérience gustative exceptionnelle.
            </AppText>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 15,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              {/* <AppText>TTTT</AppText> */}

              <View
                style={{
                  width: WINDOW_WIDTH * 0.15,
                  height: WINDOW_WIDTH * 0.04,
                  alignSelf: "center",
                  backgroundColor: "#159B7B",
                  borderRadius: 20,
                  marginRight: 5,
                }}
              ></View>
              <View
                style={{
                  width: WINDOW_WIDTH * 0.04,
                  height: WINDOW_WIDTH * 0.04,
                  alignSelf: "center",
                  backgroundColor: "rgba(163, 176, 173, 0.79)",
                  borderRadius: 500,
                  marginHorizontal: 2,
                }}
              ></View>
              <View
                style={{
                  width: WINDOW_WIDTH * 0.04,
                  height: WINDOW_WIDTH * 0.04,
                  alignSelf: "center",
                  backgroundColor: "rgba(163, 176, 173, 0.79)",
                  borderRadius: 500,
                  marginHorizontal: 2,
                }}
              ></View>
              <View
                style={{
                  width: WINDOW_WIDTH * 0.04,
                  height: WINDOW_WIDTH * 0.04,
                  alignSelf: "center",
                  backgroundColor: "rgba(163, 176, 173, 0.79)",
                  borderRadius: 500,
                  marginHorizontal: 2,
                }}
              ></View>
            </View>
            <Pressable
              style={{
                paddingVertical: 15,
                paddingHorizontal: 25,
                backgroundColor: "#159B7B",
                borderRadius: 9,
              }}
              onPress={() => navigation.navigate("OnBoardingThirdScreen")}

            >
              <AppText color="#ffff">Next</AppText>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({});

export default OnBoardingSecondScreen;
