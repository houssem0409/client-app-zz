import React from "react";
import { View } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import Swiper from "react-native-swiper";

import QuickAccessTrack from "./card/QuickAccessTrack";
import AnimatedLottieView from "lottie-react-native";

const SwipperTrack = ({ incommingOrders }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  console.log("length ===>", incommingOrders?.length);

  return (
    <View style={{ flex: 1 }}>
      <Swiper
        activeDotColor="green"
        loop={false}
        dotStyle={{ marginTop: 100 }}
        activeDotStyle={{ marginTop: 100 }}
      >
        {incommingOrders?.length <= 0 ? (
          <View
            style={[
              Boolean(true)
                ? { backgroundColor: "#159B7B" }
                : { backgroundColor: "#FEBF3F" },
              {
                height: "70%",

                borderRadius: 8,
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.2,
                shadowRadius: 16,
                justifyContent: "center",
              },
            ]}
          >
            <AnimatedLottieView
              source={require("./../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "100%",
                height: "50%",
                justifyContent: "center",
              }}
              speed={3}
            />
          </View>
        ) : (
          incommingOrders?.map((order: any, index: any) => (
            <View
              key={index}
              style={{
                flex: 1,
                height: "100%",
              }}
            >
              <QuickAccessTrack apiKey={index} order={order} />
              <View></View>
            </View>
          ))
        )}
      </Swiper>
    </View>
  );
};

export default SwipperTrack;
