import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import FastImage from "react-native-fast-image";
import { ActivityIndicator } from "react-native-paper";
import { API } from "../../config/baseApi";
import Pizza from "../../utils/interfaces/Pizza";

interface props {
  selectedPizza: Pizza;
}

const PizzaDetailImage = ({ selectedPizza }: props) => {
  const [loadingImage, setLoadingImage] = useState(false);
  return (
    <View style={[styles.pizzaWrapper]}>
      <View style={styles.viewImageTopping}>
        {loadingImage && (
          <View style={styles.indicatorWrapper}>
            <ActivityIndicator
              size="large"
              color="#159B7B"
              style={styles.indicator}
            />
          </View>
        )}
        <FastImage
          style={{
            height: "100%",
            width: "100%",
            borderRadius: 9,
          }}
          source={{
            uri: `${API}/photo?pizza=${selectedPizza?.name}`,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}
          onLoadStart={() => {
            setLoadingImage(true);
          }}
          onLoadEnd={() => {
            setLoadingImage(false);
          }}
          onError={() => console.log("errror image")}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  pizzaWrapper: {
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 40,
  },
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 40,
  },
  indicatorWrapper: {
    position: "absolute",
    zIndex: 2,
    height: "100%",
    width: "100%",
  },
  indicator: {
    backgroundColor: "#FFFFFF",
    height: "100%",
    width: "100%",
  },
});
export default PizzaDetailImage;
