import { ImageBackground, Pressable, View } from "react-native"
import AppText from "./Buttons/AppText"




const FirstOnBoarding = ({doSkip}) => {


    return(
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
    )

}

export default FirstOnBoarding

