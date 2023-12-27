import React, { useState } from "react";
import { StyleSheet, View, Image, ActivityIndicator } from "react-native";
import FastImage from "react-native-fast-image";
import { API } from "../../config/baseApi";
import AppText from "../Buttons/AppText";

interface props {
  pizzaName: string;
}

const DefaultPizza = ({ pizzaName }: props) => {
  const [loadingImage, setLoadingImage] = useState(false);
  return (
    <View style={styles.viewImageTopping}>
      <View style={styles.ImageWrapper}>
        {loadingImage && (
          <View
            style={{
              position: "absolute",
              zIndex: 2,
              height: "80%",
              width: "100%",
            }}
          >
            <ActivityIndicator
              size="large"
              color="#159B7B" // Set the color you want for the loader
              style={{
                backgroundColor:
                  pizzaName == "PZZ_Start" ? "#FFFFFF" : "#F9F9F9",
                height: "90%",
                width: "100%",
              }}
            />
          </View>
        )}
        <FastImage
          style={{ width: "100%", height: 85 }}
          source={{
            uri: `${API}/photo?pizza=${pizzaName}`,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.contain}
          onLoadStart={() => {
            console.log("load image");
            setLoadingImage(true);
          }}
          onLoadEnd={() => {
            setLoadingImage(false);
          }}
          
          onError={() => console.log("errror image")}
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
});
export default DefaultPizza;
