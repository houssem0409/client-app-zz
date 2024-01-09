import React, { useState } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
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
            uri: `${API}/photo?pizza=${pizzaName}`,
            priority: FastImage.priority.normal,
            cache: FastImage.cacheControl.web,
          }}
          resizeMode={FastImage.resizeMode.contain}
          onLoadStart={() => {
            setLoadingImage(true);
          }}
          onLoadEnd={() => {
            setLoadingImage(false);
          }}
          onError={() => console.log("error image")}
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
