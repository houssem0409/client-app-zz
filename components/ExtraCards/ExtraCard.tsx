import { useEffect, useState } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { useSelector } from "react-redux";
import { API } from "../../config/baseApi";
import AppText from "../Buttons/AppText";
import FastImage from "react-native-fast-image";
import { themeColors } from "../../utils/Theme/Colors";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import React from "react";

const getExtraItemQuantity = (extraArray, itemName) => {
  const extraItem = extraArray.find((item) => item.name === itemName);
  return extraItem ? extraItem.quantity : 0;
};
const ExtraCard = ({ item }: any) => {
  const [loadingImage, setLoadingImage] = useState(false);
  const [country, setCountry] = useState(null);
  const extraState = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.extra
  );
  const getCountry = async () => {
    const country = await getFromSecureStorage("country");
    return country;
  };

  useEffect(() => {
    getCountry()
      .then((response) => {
        setCountry(response);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <View style={styles.container}>
      {getExtraItemQuantity(extraState, item?.name) > 0 ? (
        <View style={styles.quantityContainer}>
          <AppText>{getExtraItemQuantity(extraState, item?.name)}</AppText>
        </View>
      ) : null}
      <View style={styles.body}>
        {loadingImage && (
          <View style={styles.loadingImageContainer}>
            <ActivityIndicator
              size="large"
              color={themeColors.btnGreen}
              style={styles.IndicatorStyle}
            />
          </View>
        )}
        <FastImage
          style={styles.fastImageStyle}
          source={{
            uri: `${API}/extraPhoto?extra=${item?.name}&country=${country}`,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.contain}
          onLoadStart={() => {
            setLoadingImage(true);
          }}
          onLoadEnd={() => setLoadingImage(false)}
        />
      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.nameContainer}>
          <AppText fontSize={12} fontWeight={600}>
            {item?.name}
          </AppText>
        </View>
        <View style={styles.priceContainer}>
          <AppText fontSize={12} fontWeight={600} color={themeColors.btnGreen}>
            {item?.price}
          </AppText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  quickAccessDeliveryWrapper: {
    height: "70%",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
  },
  quickAccessWrapperHeader: {
    padding: 5,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
  quickAccessWrapperBody: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  quickAccessWrapperFooter: {
    width: "90%",
    alignSelf: "center",
    marginTop: 5,
    borderRadius: 5,
  },
  container: {
    height: "auto",
    paddingVertical: 10,
    justifyContent: "center",
  },
  quantityContainer: {
    height: 22,
    paddingHorizontal: 5,
    backgroundColor: themeColors.secondaryColor,
    position: "absolute",
    borderRadius: 4,
    right: 4,
    top: "15%",
    justifyContent: "center",
    alignItems: "center",
  },
  body: {
    alignItems: "center",
    width: "100%",
  },
  loadingImageContainer: {
    position: "absolute",
    zIndex: 2,
    height: "80%",
    width: "100%",
  },
  IndicatorStyle: {
    backgroundColor: themeColors.MessageContentText,
    height: "100%",
    width: "100%",
  },
  fastImageStyle: {
    width: "100%",
    height: 80,
  },
  detailsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  nameContainer: {
    width: "50%",
    padding: 5,
  },
  priceContainer: {
    width: "50%",
    padding: 5,
    alignItems: "flex-end",
  },
});

export default ExtraCard;
