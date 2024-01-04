import React, { useState } from "react";
import { StyleSheet, View, Image } from "react-native";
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
          <View
            style={{
              position: "absolute",
              zIndex: 2,
              height: "100%",
              width: "100%",
            }}
          >
            <ActivityIndicator
              size="large"
              color="#159B7B" // Set the color you want for the loader
              style={{
                backgroundColor: "#FFFFFF",
                height: "100%",
                width: "100%",
              }}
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
});
export default PizzaDetailImage;
