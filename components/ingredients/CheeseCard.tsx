import React, { useEffect } from "react";
import { Text, StyleSheet, View, Image } from "react-native";
import { useStore } from "react-redux";

import { Store } from "redux";
import { themeColors } from "../../utils/Theme/Colors";

import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";
import { getIngrediantImage } from "../../utils";
import Topping from "../../utils/interfaces/Topping";

interface CProps {
  setClickedCheese: (arg: Topping) => void;
  props: Topping;
  clickedCheese: Topping;
}

const CheeseCard = ({ props, clickedCheese, setClickedCheese }: CProps) => {
  const store = useStore() as Store;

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
  console.log("clicked cheese", clickedCheese);

  useEffect(() => {}, [props]);
  return (
    <View>
      <View testID="container" style={styles.container}>
        <View
          style={[
            clickedCheese?.toppingName == props?.toppingName
              ? {
                  backgroundColor: themeColors.secondaryGray,
                  borderRadius: 5,
                  borderColor: themeColors.primaryGray,
                  borderStyle: "solid",
                  borderWidth: 4,
                }
              : { backgroundColor: themeColors.primaryGray },
            styles.wrapper,
          ]}
        >
          <View style={{ height: 45, marginLeft: 5 }}>
            <View style={{ justifyContent: "center" }}>
              <AppText
                testID="legume-name"
                style={{ fontWeight: "700", fontSize: 16, lineHeight: 21 }}
                fontSize={16}
                fontWeight={700}
              >
                {props?.toppingName}
              </AppText>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                marginRight: 8,
              }}
            >
              <AppText
                fontSize={14}
                fontWeight={400}
                style={{
                  fontWeight: "400",
                  color: "black",
                  fontSize: 14,
                  lineHeight: 21,
                }}
              >
                {props?.portion}
              </AppText>
              <AppText
                testID="legume-price"
                fontSize={14}
                fontWeight={700}
                style={{ fontWeight: "700", fontSize: 14, lineHeight: 21 }}
              >
                {props?.price} dt
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.wrapperVide}>
          {props.quantity > 0 ? (
            <View style={styles.fixedQuantity}>
              <Text style={{ color: themeColors.whiteColor }}>
                {" "}
                {props.quantity}
              </Text>
            </View>
          ) : (
            <></>
          )}
        </View>

        <View style={styles.circle}>
          <Image
            style={{
              height: "100%",
              width: "100%",
              resizeMode: "contain",
              zIndex: 3,
              alignSelf: "flex-end",
            }}
            source={getIngrediantImage(props.toppingName)}
          />
        </View>
        {clickedCheese?.toppingName == props?.toppingName && (
          <View
            style={{
              height: windowHeight * 0.12,
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                height: windowHeight * 0.04,
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-end",
                justifyContent: "space-evenly",
              }}
            >
              <AppButton
                disabled={props.quantity == 0 ? true : false}
                testID="minusButton-test-id"
                onPress={() => doDecrease()}
                title={"-"}
                color={themeColors.yellowGold}
                textColor={themeColors.TextColor}
                fontSize={18}
                fontWeigth={700}
                style={styles.moinsBtn}
                width="49%"
              />
              <AppText testID="myQuantity" fontSize={18} fontWeight={700}>
                {props.quantity}
              </AppText>
              <AppButton
                testID="plusButton-test-id"
                onPress={() => doIncrease()}
                title={"+"}
                color={themeColors.yellowGold}
                textColor={themeColors.TextColor}
                fontSize={18}
                fontWeigth={700}
                style={styles.moinsBtn}
                width="49%"
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 0.2,
    width: windowWidth * 0.4,
    marginLeft: 15,
    marginRight: 6,
    zIndex: 1,
  },
  wrapperVide: {
    height: windowHeight * 0.02,
    width: windowWidth * 0.4,
    backgroundColor: "white",
    position: "absolute",
    zIndex: 2,
    justifyContent: "flex-start",
    borderBottomColor: themeColors.primaryGray,
    borderStyle: "solid",
    borderBottomWidth: 4,
  },
  wrapper: {
    height: windowHeight * 0.14,
    width: windowWidth * 0.4,
    alignSelf: "center",
    position: "absolute",
    borderRadius: windowHeight * 0.02,
    display: "flex",
    justifyContent: "flex-end",
  },
  fixedQuantity: {
    zIndex: 1,
    position: "absolute",
    height: windowHeight * 0.04,
    width: windowHeight * 0.04,
    backgroundColor: "#159B7B",
    justifyContent: "center",
    borderBottomRightRadius: 30,
    borderTopLeftRadius: 5,
    marginTop: windowHeight * 0.015,
    alignItems: "center",
  },
  circle: {
    height: windowHeight * 0.07,
    width: windowHeight * 0.07,
    backgroundColor: "white",
    justifyContent: "center",
    alignSelf: "center",
    borderBottomLeftRadius: windowHeight * 0.035,
    borderBottomRightRadius: windowHeight * 0.035,
    zIndex: 2,
  },
  moinsBtn: {
    width: 25,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 500,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
});
export default CheeseCard;
