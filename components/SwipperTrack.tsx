import React from "react";
import { View, StyleSheet } from "react-native";
import Swiper from "react-native-swiper";
import QuickAccessTrack from "./card/QuickAccessTrack";
import AnimatedLottieView from "lottie-react-native";
import Pizza from "../utils/interfaces/Pizza";
import { themeColors } from "../utils/Theme/Colors";

interface CStore {
  publicKey: string;
  store: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface order {
  id: string;
  orderNumber: string;
  deliveredBy: string;
  Client: {
    FullName: string;
    phoneNumber: string;
    address: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
  Store: CStore;
  isPaid: boolean;
  deliveryFees: number;
  totalCost: number;
  Status: string;
  createdAt: string;
  updatedAt: string;
  orderLine: [
    {
      id: string;
      orderNumber: string;
      product: [Pizza];
    }
  ];
  OrderType: string;
  estimatedDeliverytime: number;
}

interface props {
  incommingOrders: order[];
}

const SwipperTrack = ({
  incommingOrders,
  doGetIncommingOrders,
  setDisplayIncommingOrder,
}: any) => {
  return (
    <View style={styles.container}>
      <Swiper
        activeDotColor="green"
        loop={false}
        dotStyle={{ marginTop: 100 }}
        activeDotStyle={{ marginTop: 100 }}
      >
        {incommingOrders?.length <= 0 ? (
          <View style={styles.emptyOrderContainer}>
            <AnimatedLottieView
              source={require("./../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={styles.loadingAnimation}
              speed={3}
            />
          </View>
        ) : (
          incommingOrders?.map((order: any, index: any) => (
            <View key={index} style={{ flex: 1, height: "100%" }}>
              <QuickAccessTrack
                apiKey={index}
                order={order}
                setDisplayIncommingOrder={setDisplayIncommingOrder}
                doGetIncommingOrders={doGetIncommingOrders}
              />
              <View></View>
            </View>
          ))
        )}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyOrderContainer: {
    backgroundColor: themeColors.btnGreen,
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
    alignItems: "center",
  },
  loadingAnimation: {
    width: "20%",
    height : "40%"
  },
});

export default SwipperTrack;
