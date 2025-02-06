import React, { useEffect, useState } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import FastImage from "react-native-fast-image";
import { useSelector } from "react-redux";
import AppText from "../Buttons/AppText";
import { themeColors } from "../../utils/Theme/Colors";

interface Props {
  pizzaName: string;
}

const DefaultPizza = ({ pizzaName }: Props) => {
  const [loadingImage, setLoadingImage] = useState(true);
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Get the pizza image URL from the Redux store
  const pizzaImageUrl = useSelector((state: Storage) => {
    const pizzasImages = state?.entities?.pizzaPhotosSlice?.pizzasImages || [];
    const pizza = pizzasImages.find((pizza) => pizza.pizza === pizzaName);
    return pizza?.urlS3 || null; // Use `url`, assuming that's the correct key
  });

  const fallbackImage = require("../../assets/noImage.png"); // Local fallback image

  useEffect(() => {
    setImageUri(pizzaImageUrl);
  }, [pizzaImageUrl]);

  // Handle image load start and end
  const handleImageLoadStart = () => setLoadingImage(true);
  const handleImageLoadEnd = () => setLoadingImage(false);
  const handleImageError = () => {
    setLoadingImage(false);
    setImageUri(null); // Force fallback image
  };

  return (
    <View style={styles.viewImageTopping}>
      <View style={styles.ImageWrapper}>
        {/* Show loader while the image is loading */}
        {loadingImage && (
          <View style={styles.indicatorWrapper}>
            <ActivityIndicator
              size="large"
              color={themeColors.btnGreen}
              style={{
                backgroundColor:
                  pizzaName === "PZZ_Start"
                    ? "#FFFFFF"
                    : themeColors.MessageContentText,
                height: "100%",
                width: "100%",
              }}
            />
          </View>
        )}
        {/* Load pizza image */}
        <FastImage
          key={pizzaName}
          style={{ width: "100%", height: "100%" }}
          source={
            imageUri
              ? {
                  uri: imageUri,
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable, // Optimized cache control
                }
              : fallbackImage // Use require() for local images
          }
          resizeMode={FastImage.resizeMode.contain}
          onLoadStart={handleImageLoadStart}
          onLoadEnd={handleImageLoadEnd}
          onError={handleImageError}
        />
      </View>

      {/* Pizza name */}
      <View style={styles.TextWrapper}>
        <AppText fontSize={14} fontWeight={400} style={{ textAlign: "center" }}>
          {pizzaName === "PZZ_Start"
            ? "Personnalisée"
            : pizzaName?.substring(4)}
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewImageTopping: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    resizeMode: "contain",
  },
  ImageWrapper: {
    height: "75%",
    width: "100%",
    justifyContent: "center",
  },
  TextWrapper: {
    height: "25%",
    width: "100%",
    justifyContent: "center",
    textAlign: "center",
  },
  indicatorWrapper: {
    position: "absolute",
    zIndex: 2,
    height: "80%",
    width: "100%",
  },
});

export default DefaultPizza;
