import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { themeColors } from "../../utils/Theme/Colors";
import MinusImg from "./../../assets/MinusIconCheese.svg";
import PlusImg from "./../../assets/PlusIconCheese.svg";
import AppText from "../Buttons/AppText";
import Topping from "../../utils/interfaces/Topping";
import { getIngredientIconImages } from "../../services/Ingrediant.service";
import FastImage from "react-native-fast-image";
import AnimatedLottieView from "lottie-react-native";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { capitalizeFirstLetter } from "../../utils";
import React from "react";

interface CProps {
  setClickedCheese: (arg: Topping) => void;
  props: Topping;
  clickedCheese: Topping;
}

const BoxIngrediant = ({ props, clickedCheese, setClickedCheese , modalResetIngrediants }: any) => {
  const store = useStore() as Store;
  const [loadingImage, setLoadingImage] = useState(false);
  const [quantity , setQuantity] = useState(props.quantity)

  const [icon, setIcon] = useState();
  const doDecrease = () => {
    try {
      clickedCheese.quantity = clickedCheese.quantity - 1;
      setClickedCheese(clickedCheese);
      store.dispatch({
        type: "basketSlice/decraseQuantity",
        payload: { name: clickedCheese },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  

  useEffect(() =>  {
    setQuantity(props.quantity)

  } , [props?.quantity , clickedCheese])

  const doIncrease = () => {
    try {
      clickedCheese.quantity = clickedCheese.quantity + 1;
      setClickedCheese(clickedCheese);
      store.dispatch({
        type: "basketSlice/increaseQuantity",
        payload: { name: clickedCheese },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  const doGetIngredientIconImages = async () => {
    const country = await getFromSecureStorage("country");

    getIngredientIconImages(props?.toppingName, capitalizeFirstLetter(country))
      .then((response: any) => {
        if (response?.status === 500) {
          return;
        }
        if (!response?.success) {
          return;
        }
        if (response?.success) {
          setIcon(response?.content?.icon);
        }
      })
      .catch((error) => {
        console.log("error --------", error);
      });
  };
  useEffect(() => {
    doGetIngredientIconImages();
  }, [props?.quantity]);

  const imageIcon = useSelector((state: Storage) => {
    const toppingName = props?.toppingName;
    const matchingImage =
      state?.entities?.animationImagesSlice?.animationImages?.find(
        (image) => image?.toppingName === toppingName
      );

    return matchingImage?.iconUrlS3
      ? matchingImage?.iconUrlS3
      : matchingImage?.imageIconUrl || null;
  });
  const fallbackImage = require("../../assets/emptyBowl.png"); // Local fallback image
const anim = useSelector((state : Storage) =>  state?.entities?.animationImagesSlice?.animationImages )
// console.log("anim =======>" , anim);

  return (
    <View>
      <View style={styles.container}>
        <View
          style={[
            clickedCheese?.toppingName == props?.toppingName
              ? styles.clicked
              : styles.notClicked,
            styles.content,
          ]}
        >
          <View style={styles.toppingNameContainer}>
            <AppText fontWeight={600} fontSize={16}>
              {props?.toppingName}
            </AppText>
            <View style={styles.weightContainer}>
              <AppText fontSize={14} fontWeight={400}>
                {props.portion} gr
              </AppText>
              <AppText fontSize={14} fontWeight={600}>
                {" "}
                {props?.price} dt
              </AppText>
            </View>
          </View>
        </View>

        <View style={styles.wrapper}>
          {loadingImage && (
            <View style={styles.loadingImageContainer}>
              {/* valider  */}
              <AnimatedLottieView
                source={require("./../../assets/lottie-animations/bolVideAnimation.json")}
                autoPlay
                loop={true}
                style={styles.imageLoading}
                imageAssetsFolder={"images"}
                speed={1}
              />
            </View>
          )}
          <FastImage
            source={
              imageIcon
                ? {
                    uri: imageIcon,
                    priority: FastImage.priority.high,
                    cache: FastImage.cacheControl.immutable, // Optimized cache control
                  }
                : fallbackImage // Use require() for local images
            }
            style={styles.fastImageStyle}
            resizeMode={FastImage.resizeMode.contain}
            onLoadStart={() => {
              setLoadingImage(true);
            }}
            onLoadEnd={() => {
              setLoadingImage(false);
            }}
          />
        </View>
      </View>
      {clickedCheese?.toppingName == props?.toppingName ? (
        <View style={styles.btnsContainer}>
          <MinusImg
            disabled={props.quantity == 0 ? true : false}
            onPress={() => doDecrease()}
          />

          <AppText testID="myQuantity" fontSize={18} fontWeight={600}>
            {props.quantity}
          </AppText>

          <PlusImg onPress={() => doIncrease()} />
        </View>
      ) : (
        <View style={styles.emptyWrapper}></View>
      )}
      {props.quantity > 0 ? (
        <View
          style={[
            clickedCheese?.toppingName == props?.toppingName
              ? styles.clickedBadge
              : styles.notClickedBadge,
            styles.badgeQuantity,
          ]}
        >
          <AppText fontSize={16} fontWeight={600} color="white">
            {quantity}
          </AppText>
        </View>
      ) : (
        <View></View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    marginHorizontal: 10,
    minWidth: 142,
  },
  content: {
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
  },
  clicked: {
    backgroundColor: themeColors.secondaryGray,
    borderColor: themeColors.primaryGray,
    borderStyle: "solid",
    borderWidth: 2,
  },
  notClicked: {
    backgroundColor: themeColors.primaryGray,
  },
  wrapper: {
    width: 70,
    height: 70,
    backgroundColor: "white",
    borderRadius: 500,
    position: "absolute",
    right: 5,
  },
  loadingImageContainer: {
    position: "absolute",
    zIndex: 2,
    height: "100%",
    width: "100%",
  },
  imageLoading: {
    alignSelf: "center",
    justifyContent: "center",
    height: "100%",
    width: "70%",
  },
  fastImageStyle: {
    width: "100%",
    height: 85,
  },
  btnsContainer: {
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginVertical: 5,
  },
  emptyWrapper: {
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    marginVertical: 5,
  },
  badgeQuantity: {
    top: 30,
    left: 10,
    borderTopLeftRadius: 9,
    borderBottomRightRadius: 30,
    backgroundColor: themeColors.btnGreen,
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
  },
  clickedBadge: {
    backgroundColor: themeColors.btnGreen,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    borderWidth: 4,
  },
  notClickedBadge: {
    backgroundColor: themeColors.btnGreen,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    borderWidth: 4,
  },
  toppingNameContainer: {
    paddingTop: 45,
    paddingHorizontal: 5,
  },
  weightContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
export default BoxIngrediant;
