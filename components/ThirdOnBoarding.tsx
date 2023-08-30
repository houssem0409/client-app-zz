import { ImageBackground, Pressable, View } from "react-native"
import AppText from "./Buttons/AppText"




const ThirdOnBoarding = ({doSkip}) => {


    return(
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
    )

}

export default ThirdOnBoarding

