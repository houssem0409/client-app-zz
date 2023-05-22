import React, { useEffect } from "react";
import { Text, StyleSheet, View, Image } from "react-native";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { themeColors } from "../../utils/Theme/Colors";
import MinusImg from "./../../assets/MinusIconCheese.svg";
import PlusImg from "./../../assets/PlusIconCheese.svg";
import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";
import { getIngrediantImage } from "../../utils";
import Topping from "../../utils/interfaces/Topping";
import App from "../../App";

interface CProps {
  setClickedCheese: (arg: Topping) => void;
  props: Topping;
  clickedCheese: Topping;
}

const BoxIngrediant = ({ props, clickedCheese, setClickedCheese }: CProps) => {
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
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );
  useEffect(() => {}, [props, state]);
  return (
    <View>
      <View
        style={{
          paddingTop: 30,
          marginHorizontal: 10,
          minWidth: 142,
        }}
      >
        <View
          style={[
            clickedCheese?.toppingName == props?.toppingName
              ? {
                  backgroundColor: themeColors.secondaryGray,
                  borderColor: themeColors.primaryGray,
                  borderStyle: "solid",
                  borderWidth: 2,
                }
              : { backgroundColor: themeColors.primaryGray },
            {
              borderBottomRightRadius: 9,
              borderBottomLeftRadius: 9,
              borderTopLeftRadius: 9,
              borderTopRightRadius: 9,
            },
          ]}
        >
          <View style={{ paddingTop: 45, paddingHorizontal: 5 }}>
            <AppText fontWeight={600} fontSize={16}>
              {props?.toppingName}
            </AppText>
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <AppText fontSize={14} fontWeight={400}>
                {props.portion}
              </AppText>
              <AppText fontSize={14} fontWeight={600}>
                {" "}
                {props?.price} dt
              </AppText>
            </View>
          </View>
        </View>

        <View
          style={{
            width: 70,
            height: 70,
            backgroundColor: "white",
            borderRadius: 500,
            position: "absolute",
            right: 5,
          }}
        >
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
      </View>
      {clickedCheese?.toppingName == props?.toppingName ? (
        <View
          style={{
            minHeight: 40,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-evenly",
            marginVertical: 5,
          }}
        >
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
        <View
          style={{
            minHeight: 40,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-evenly",
            marginVertical: 5,
          }}
        ></View>
      )}
      {props.quantity > 0 ? (
        <View
          style={[
            clickedCheese?.toppingName == props?.toppingName
              ? {
                  backgroundColor: "#159B7B",
                  borderColor: "#159B7B",
                  borderStyle: "solid",
                  borderWidth: 4,
                }
              : {
                  backgroundColor: "#159B7B",
                  borderColor: "#159B7B",
                  borderStyle: "solid",
                  borderWidth: 4,
                },
            {
              top: 30,
              left: 10,
              borderTopLeftRadius: 9,
              borderBottomRightRadius: 30,
              backgroundColor: "#159B7B",
              height: 40,
              width: 40,
              justifyContent: "center",
              alignItems: "center",
              position: "absolute",
            },
          ]}
        >
          <AppText fontSize={16} fontWeight={600} color="white">
            {props.quantity}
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
    borderRadius: 5,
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
export default BoxIngrediant;
