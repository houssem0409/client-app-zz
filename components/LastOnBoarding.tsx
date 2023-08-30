import { ImageBackground, Pressable, View } from "react-native";
import AppText from "./Buttons/AppText";

const LastOnBoarding = ({ doSkip }) => {
  return (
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
          <AppText color="#ffffff" style={{ textDecorationLine: "underline" }}>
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
        <View style={{ alignItems: "center", width: "100%", height: "50%" }}>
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
  );
};

export default LastOnBoarding;
