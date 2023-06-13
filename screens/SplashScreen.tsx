import React from "react";
import { View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

import AnimatedLottieView from "lottie-react-native";

function SplashScreen(): React.ReactElement {
 
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <AnimatedLottieView
        source={require("./../assets/lottie-animations/SplashLottie.json") }
        imageAssetsFolder={'images'}
        autoPlay
        loop
        style={{
          alignSelf: "center",
          width: "100%",
          height: "80%",
          justifyContent: "center",
        }}
      />
    </View>
  );
}



export default SplashScreen;
