import React, { useState } from "react";
import { ActivityIndicator, Image, StyleSheet, View } from "react-native";
import FastImage from "react-native-fast-image";
import Pizza from "../../utils/interfaces/Pizza";
import { useSelector } from "react-redux";
import { themeColors } from "../../utils/Theme/Colors";

interface props {
  selectedPizza: Pizza;
  isFavorite?: any;
}

const PizzaDetailImage = ({ selectedPizza, isFavorite }: props) => {
  const [loadingImage, setLoadingImage] = useState(false);
  const pizzaImageUrl = useSelector((state: Storage) => {
    const pizzasImages = state?.entities?.pizzaPhotosSlice?.pizzasImages || [];
    const pizza = pizzasImages.find(
      (pizza) => pizza.pizza === selectedPizza.name
    ); // Make sure 'pizzaName' matches your state property
    return pizza ? pizza.urlS3 : null; // Return the URL if found, or null if not found
  });
  const fallbackImage = require("../../assets/noImage.png"); // Local fallback image

  return (
    <View style={[styles.pizzaWrapper]}>
      {isFavorite ? (
        <View style={styles.viewImageTopping}>
          <Image
            source={require("./../../assets/pizzaFavoriteImage.png")}
            style={{
              height: "100%",
              width: "100%",
              borderRadius: 9,
            }}
          />
        </View>
      ) : (
        <View style={styles.viewImageTopping}>
          {loadingImage && (
            <View style={styles.indicatorWrapper}>
              <ActivityIndicator
                size="large"
                color={themeColors.btnGreen}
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
            source={
              pizzaImageUrl
                ? {
                    uri: pizzaImageUrl,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable, // Optimized cache control
                  }
                : fallbackImage // Use require() for local images
            }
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
      )}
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
