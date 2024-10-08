import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import AnimatedLottieView from "lottie-react-native";
import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import { settings } from "../utils";
import CommingSoonBox from "./cards/iconCard/CommingSoonBox";

interface CPriceSize {
  size: string;
  price: number;
}

interface props {
  sellingType: string;
  pizzaPriceSize: CPriceSize;
  handlePizzaSize: (args: CPriceSize) => void;
  LoadSmall: Boolean;
}

const SizeButtons = ({
  sellingType,
  handlePizzaSize,
  pizzaPriceSize,
  LoadSmall,
}: props) => {
  return (
    <View>
      {LoadSmall ? (
        <View style={styles.sizesView}>
          {/* Valider */}
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={styles.loadingAnimation}
          />
        </View>
      ) : (
        <View testID="container-test-id" style={styles.sizesView}>
          {!settings.pizzasLargeAndSmall ? (
            <View style={[styles.btnSizeSmall]}>
              <CommingSoonBox size={"small"} />
            </View>
          ) : (
            <Pressable
              testID="btn-pizza-size-20-test-id"
              style={[
                styles.btnSizeSmall,
                {
                  backgroundColor:
                    sellingType == "delivery"
                      ? pizzaPriceSize?.size == "Small"
                        ? themeColors.yellowGold
                        : themeColors.unSelectedSizeColor
                      : pizzaPriceSize?.size == "Small"
                      ? themeColors.yellowGold
                      : themeColors.unSelectedSizeColor,
                  borderColor:
                    sellingType == "delivery" && pizzaPriceSize?.size == "Small"
                      ? themeColors.secondaryColor
                      : undefined,
                  borderWidth:
                    sellingType == "delivery" && pizzaPriceSize?.size == "Small"
                      ? 1
                      : undefined,
                },
              ]}
              onPress={() => handlePizzaSize({ size: "Small", price: 4 })}
            >
              <View style={styles.sizeTextContainer}>
                <AppText fontWeight={600} fontSize={28} style={styles.textSize}>
                  20 <AppText fontWeight={400}> cm</AppText>
                </AppText>
              </View>
              <View style={styles.priceContainer}>
                <AppText
                  fontSize={12}
                  fontWeight={pizzaPriceSize.size == "Small" ? 700 : 400}
                  style={styles.sizeText}
                >
                  Small
                </AppText>
                <AppText
                  fontSize={12}
                  fontWeight={pizzaPriceSize.size == "Small" ? 700 : 400}
                  style={styles.sizeText}
                >
                  3
                </AppText>
              </View>
            </Pressable>
          )}
          <Pressable
            testID="btn-pizza-size-30-test-id"
            style={[
              styles.btnSize,
              {
                backgroundColor:
                  sellingType == "delivery"
                    ? pizzaPriceSize?.size == "Medium"
                      ? themeColors.yellowGold
                      : themeColors.unSelectedSizeColor
                    : pizzaPriceSize?.size == "Medium"
                    ? themeColors.yellowGold
                    : themeColors.unSelectedSizeColor,
                borderColor:
                  sellingType == "delivery" && pizzaPriceSize?.size == "Medium"
                    ? themeColors.secondaryColor
                    : undefined,
                borderWidth:
                  sellingType == "delivery" && pizzaPriceSize?.size == "Medium"
                    ? 1
                    : undefined,
              },
            ]}
            onPress={() => handlePizzaSize({ size: "Medium", price: 6 })}
          >
            <View style={styles.sizeTextContainer}>
              <AppText fontWeight={600} fontSize={28} style={styles.textSize}>
                30 <AppText fontWeight={400}> cm</AppText>
              </AppText>
            </View>
            <View style={styles.priceContainer}>
              <AppText
                fontSize={12}
                fontWeight={pizzaPriceSize.size == "Medium" ? 700 : 400}
                style={styles.sizeText}
              >
                Medium
              </AppText>
              <AppText
                fontSize={12}
                fontWeight={pizzaPriceSize.size == "Medium" ? 700 : 400}
                style={styles.sizeText}
              >
                4
              </AppText>
            </View>
          </Pressable>
          {!settings.pizzasLargeAndSmall ? (
            <View style={[styles.btnSizeSmall]}>
              <CommingSoonBox size={"large"} />
            </View>
          ) : (
            <Pressable
              testID="btn-pizza-size-40-test-id"
              style={[
                styles.btnSizeLarge,
                {
                  backgroundColor:
                    sellingType == "delivery"
                      ? pizzaPriceSize.size == "Large"
                        ? themeColors.yellowGold
                        : themeColors.unSelectedSizeColor
                      : pizzaPriceSize.size == "Large"
                      ? themeColors.yellowGold
                      : themeColors.unSelectedSizeColor,
                  borderColor:
                    sellingType == "delivery" && pizzaPriceSize.size == "Large"
                      ? themeColors.secondaryColor
                      : undefined,
                  borderWidth:
                    sellingType == "delivery" && pizzaPriceSize.size == "Large"
                      ? 1
                      : undefined,
                },
              ]}
              onPress={() => handlePizzaSize({ size: "Large", price: 8 })}
            >
              <View style={styles.sizeTextContainer}>
                <AppText fontWeight={600} fontSize={28} style={styles.textSize}>
                  42 <AppText fontWeight={400}> cm</AppText>
                </AppText>
              </View>
              <View style={styles.priceContainer}>
                <AppText
                  fontSize={12}
                  fontWeight={pizzaPriceSize.size == "Large" ? 700 : 400}
                  style={styles.sizeText}
                >
                  Large
                </AppText>
                <AppText
                  fontSize={12}
                  style={styles.sizeText}
                  fontWeight={pizzaPriceSize.size == "Large" ? 700 : 400}
                >
                  5
                </AppText>
              </View>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  sizesView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: WINDOW_HEIGHT * 0.125,
    width: "100%",
  },
  btnSize: {
    height: WINDOW_HEIGHT * 0.125,
    width: "27%",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    borderStyle: "solid",
    paddingVertical: 5,
  },
  btnSizeSmall: {
    height: WINDOW_HEIGHT * 0.125,
    width: "27%",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    borderStyle: "solid",
  },
  btnSizeLarge: {
    height: WINDOW_HEIGHT * 0.125,
    width: "27%",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    borderStyle: "solid",
  },
  loadingAnimation: {
    alignSelf: "center",
    width: "50%",
    height: "60%",
    justifyContent: "center",
    alignItems: "center",
  },
  textSize: {
    alignSelf: "center",
  },
  sizeTextContainer: {
    height: "50%",
    width: "100%",
    alignSelf: "center",
    justifyContent: "flex-end",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 7,
  },
  sizeText: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 21,
  },
});

export default SizeButtons;
