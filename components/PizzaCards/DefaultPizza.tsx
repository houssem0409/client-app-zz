import React, { useEffect, useState } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import FastImage from "react-native-fast-image";
import { API } from "../../config/baseApi";
import AppText from "../Buttons/AppText";
import { useSelector } from "react-redux";

interface props {
  pizzaName: string;
}
const getCacheBustingUrl = (baseUrl, pizzaName) => {
  const timestamp = new Date().getTime(); // Get current timestamp
  return `${baseUrl}/photo?pizza=${pizzaName}&t=${timestamp}`;
};
const DefaultPizza = ({ pizzaName }: props) => {
  const [loadingImage, setLoadingImage] = useState(false);
  // const [imageUrl, setImageUrl] = useState(getCacheBustingUrl(API, pizzaName));

  // useEffect(() => {
  //   setImageUrl(getCacheBustingUrl(API, pizzaName));
  // }, [pizzaName]);

  const pizzaImageUrl = useSelector((state: Storage) => {
    const pizzasImages = state?.entities?.pizzaPhotosSlice?.pizzasImages || [];
    const pizza = pizzasImages.find((pizza) => pizza.pizza === pizzaName); // Make sure 'pizzaName' matches your state property
    return pizza ? pizza.uri : null; // Return the URL if found, or null if not found
  });
  console.log(pizzaImageUrl);
  
  return (
    <View style={styles.viewImageTopping}>
      <View style={styles.ImageWrapper}>
        {loadingImage && (
          <View style={styles.indicatorWrapper}>
            <ActivityIndicator
              size="large"
              color="#159B7B"
              style={{
                backgroundColor:
                  pizzaName == "PZZ_Start" ? "#FFFFFF" : "#F9F9F9",
                height: "100%",
                width: "100%",
              }}
            />
          </View>
        )}
        <FastImage
          key={pizzaName}
          style={{ width: "100%", height: "100%" }}
          source={{
           uri: pizzaImageUrl.startsWith("file://") ? pizzaImageUrl : `file://${pizzaImageUrl}`, 
            priority: FastImage.priority.normal,
            cache: FastImage.cacheControl.web,
          }}
          resizeMode={FastImage.resizeMode.contain}
        
        />
      </View>

      <View style={styles.TextWrapper}>
        <AppText fontSize={14} fontWeight={400} style={{ textAlign: "center" }}>
          Pizza{" "}
          {pizzaName == "PZZ_Start" ? "Personaliser" : pizzaName.substring(4)}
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
