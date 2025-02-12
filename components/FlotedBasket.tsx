import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React, { useEffect, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  View,
  StyleSheet,
  Animated,
} from "react-native";
import AppText from "./Buttons/AppText";
import { quantityInBasket } from "../utils";
import AnimatedLottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { API } from "../config/baseApi";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import IconBasket from "react-native-vector-icons/SimpleLineIcons";
import Icon from "react-native-vector-icons/AntDesign";
import { NavigationContext } from "@react-navigation/native";
import { themeColors } from "../utils/Theme/Colors";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";

function FlotedBasket({
  catalogueType,
  productsOrder,
  extraStateInOrder,
  position,
  extraState,
  setCatalogueType,
  startAnimation,
  isVisible,
}) {
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);
  const [country, setCountry] = useState(null);
  const extraStateInOrderrr = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  const extraStateInOrderr = useSelector(
    (state: Storage) => state?.entities?.basketSlice
  );
  const deleteExtra = (item: any) => {
    try {
      store.dispatch({
        type: "basketSlice/decreaseQuantityExtra",
        payload: { name: item?.name },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };
  const doAddExtraToBasket = () => {
    try {
      store.dispatch({
        type: "orderSlice/setExtras",
        payload: { extras: extraState },
      });

      try {
        store.dispatch({
          type: "basketSlice/emptyExtras",
        });
        setCatalogueType("Pizzas");
        startAnimation();
      } catch (error) {
        console.log("error redux store", error);
      }
    } catch (error) {
      console.log("error redux store", error);
    }
  };
  const getCountry = async () => {
    const country = getFromSecureStorage("country");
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
    <>
      {catalogueType == "Pizzas" && isVisible ? (
        <Animated.View
          style={[
            productsOrder?.length > 0 || extraStateInOrderrr?.length > 0
              ? {
                  height: WINDOW_HEIGHT * 0.17,
                  transform: [{ translateY: position }],
                }
              : {
                  height: WINDOW_HEIGHT * 0.075,
                  transform: [{ translateY: position }],
                },
            styles.animatedWrapper,
          ]}
        >
          <View style={styles.bodyWrapper}>
            <Pressable
              style={{ marginTop: 10, marginLeft: 10 }}
              onPress={() => navigation.navigate("RootTabPanierCycleHome")}
            >
              <AppText color="#000">Voir le panier</AppText>
              <AppText
                color="#000"
                fontSize={14}
                fontWeight={400}
              >{`(${quantityInBasket(
                productsOrder,
                extraStateInOrderrr
              )} produits)`}</AppText>
            </Pressable>
          </View>

          <Pressable
            style={styles.basketPress}
            onPress={() => navigation.navigate("RootTabPanierCycleHome")}
          >
            {/* Valider */}

            <AnimatedLottieView
              source={require("./../assets/lottie-animations/pickup-order")}
              autoPlay
              loop
              style={styles.animatedLottie}
            />
          </Pressable>
        </Animated.View>
      ) : catalogueType != "Pizzas" ? (
        <>
          {extraStateInOrder?.length > 0 ? (
            <LinearGradient
              colors={[themeColors.secondaryColor, "#FFF1D3"]}
              start={{ x: 1, y: 1 }}
              end={{ x: 0, y: 1 }}
              style={[
                { width: "100%" },
                extraState.length > 0
                  ? {
                      height: WINDOW_HEIGHT * 0.187,
                    }
                  : {
                      height: WINDOW_HEIGHT * 0.075,
                    },
              ]}
            >
              <View style={styles.extraWrapper}>
                <View style={styles.extraContent}>
                  <ScrollView horizontal={true} style={styles.scrollViewStyle}>
                    {extraStateInOrder?.length > 0
                      ? extraState?.map((ext) => {
                          return Array.from(
                            { length: ext?.quantity },
                            (_, i) => (
                              <View key={i} style={styles.pressableContainer}>
                                <View style={styles.emptyContainer}></View>
                                <Pressable
                                  style={styles.closePressable}
                                  onPress={() => deleteExtra(ext)}
                                  hitSlop={{
                                    top: 10,
                                    bottom: 10,
                                    left: 10,
                                    right: 10,
                                  }}
                                >
                                  <Icon
                                    name="close"
                                    size={10}
                                    color="#000"
                                    style={{ fontWeight: "800" }}
                                  />
                                </Pressable>

                                <Image
                                  style={styles.imageStyle}
                                  source={{
                                    uri: `${API}/extraPhoto?extra=${ext?.name}&country=${country}`,
                                  }}
                                />
                              </View>
                            )
                          );
                        })
                      : null}
                  </ScrollView>
                </View>
                <View style={styles.extraFlottedContainer}>
                  <View style={styles.extraFlottedWrapper}>
                    <View style={styles.emptyInExtra} />
                    <Pressable
                      style={styles.pressableInExtra}
                      onPress={() => doAddExtraToBasket()}
                    >
                      <IconBasket
                        name="basket"
                        size={24}
                        style={{ marginRight: 5 }}
                      />
                      <AppText>Ajouter au panier</AppText>
                    </Pressable>
                  </View>
                </View>
              </View>
            </LinearGradient>
          ) : (
            <></>
          )}
        </>
      ) : (
        <></>
      )}
    </>
  );
}
const styles = StyleSheet.create({
  animatedWrapper: {
    zIndex: 3,
    width: "100%",
    bottom: 0,
  },
  bodyWrapper: {
    height: "100%",
    width: "100%",
    backgroundColor: themeColors.secondaryColor,
    position: "absolute",
    bottom: 0,
    zIndex: 1,
  },
  basketPress: {
    height: "100%",
    width: "10%",
    position: "absolute",
    zIndex: 2,
    right: 0,
    top: 0,
    justifyContent: "flex-start",
  },
  animatedLottie: {
    alignSelf: "center",
    width: 120,
    height: "100%",
    right: 0,
    top: -49,
  },
  extraWrapper: {
    height: "100%",
    width: "100%",
    flexDirection: "row",
  },
  extraContent: {
    width: "65%",
    height: "100%",
    paddingHorizontal: 10,
  },
  scrollViewStyle: {
    height: "100%",
    flexDirection: "row",
    paddingVertical: 3,
  },
  pressableContainer: {
    height: WINDOW_HEIGHT * 0.12,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  emptyContainer: {
    height: WINDOW_HEIGHT * 0.078,
    width: WINDOW_HEIGHT * 0.078,
    backgroundColor: "#fff",
    borderRadius: 500,
    marginRight: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  closePressable: {
    height: 18,
    minWidth: 18,
    paddingHorizontal: 5,
    backgroundColor: themeColors.primaryRedColor,
    position: "absolute",
    borderRadius: 500,
    right: 8,
    top: "5%",
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    position: "absolute",
    top: 0,
    height: 60,
    width: "80%",
    resizeMode: "contain",
  },
  extraFlottedContainer: {
    width: "35%",
    height: "100%",
    paddingTop: 20,
  },
  extraFlottedWrapper: {
    flexDirection: "row",
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "space-between",
    maxWidth: "80%",
  },
  emptyInExtra: {
    height: "100%",
    width: 1.5,
    backgroundColor: "#EFB43F",
    marginRight: 7,
  },
  pressableInExtra: {
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
});
export default FlotedBasket;
