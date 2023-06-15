import React from "react";
import { View } from "react-native";

import AnimatedLottieView from "lottie-react-native";

const SplashScreenComponent = ({ setAppReady }: any) => {
  return (
    <View style={{ flex: 1  , backgroundColor : "white"}}>
      <AnimatedLottieView
        source={require("./../assets/lottie-animations/SpalshScreenAnimation.json")}
        autoPlay
        loop={false}
        style={{
          alignSelf: "center",
          width: "100%",
          height: "100%",
          justifyContent: "center",
        }}
        onAnimationFinish={() => {
          setAppReady(true);
        }}
        speed={1}
        
        // duration={3000}
      />
    </View>
  );
}

export default SplashScreenComponent;
