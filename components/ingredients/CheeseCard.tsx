import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable, Image } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import SVGimage from "./../../assets/pizza.svg";
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";
const CheeseCard = ({ props, clickedCheese }: any) => {
  const [myQuantity, setMyQuantity] = useState(1);
  const [myCompo, setMyCompo] = useState(Object);

  useEffect(() => {
    setMyCompo(clickedCheese);
  }, [setMyQuantity]);
  return (
    <View>
      <View style={styles.container}>
        <View
          style={[
            clickedCheese?.name == props?.name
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
          <View style={{ height: 40, marginLeft: 5 }}>
            <View>
              <Text style={{ fontWeight: "700", fontSize: 14 }}>
                {props?.name}
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontWeight: "400", color: "black", fontSize: 10 }}>
                200 gr
              </Text>
              <Text style={{ fontWeight: "700", fontSize: 14 }}>
                {props?.price} dt
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.wrapperVide}></View>
        <View style={styles.circle}>
          {props.name == "Gruyère" || props.name == "Brie de Meaux" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/cheese.png")}
            />
          ) : null}
          {props.name == "Munster" || props.name == "Charolais" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/cheeseCarre.png")}
            />
          ) : null}
          {props.name == "Pélardon" || props.name == "Bleu d'Auvergne" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/CheeseRapee.png")}
            />
          ) : null}
        </View>
        {clickedCheese?.name == props?.name && (
          <View
            style={{
              height: windowHeight * 0.12,
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-end",
              justifyContent: "space-evenly",
            }}
          >
            <AppButton
              onPress={() => {
                const newQuantity = myQuantity - 1;
                setMyQuantity(newQuantity);
                console.log("new Quantity ==>", myQuantity);
              }}
              title={"-"}
              color={themeColors.primaryGray}
              textColor={themeColors.TextColor}
              fontSize={18}
              fontWeigth={700}
              style={styles.moinsBtn}
              width="49%"
            />
            <AppText fontSize={18} fontWeight={700}>
              {myQuantity}
            </AppText>
            <AppButton
              onPress={() => {
                const newQuantity = myQuantity + 1;
                setMyQuantity(newQuantity);
                console.log("new Quantity ==>", myQuantity);
              }}
              title={"+"}
              color={themeColors.primaryGray}
              textColor={themeColors.TextColor}
              fontSize={18}
              fontWeigth={700}
              style={styles.moinsBtn}
              width="49%"
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 0.24,
    width: windowWidth * 0.3,
    marginLeft: 15,
    marginRight: 6,
    zIndex: 1,
  },
  wrapperVide: {
    height: windowHeight * 0.02,
    width: windowWidth * 0.3,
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
    width: windowWidth * 0.3,
    alignSelf: "center",
    position: "absolute",
    borderRadius: windowHeight * 0.02,
    display: "flex",
    justifyContent: "flex-end",
 
  },
  circle: {
    height: windowHeight * 0.08,
    width: windowWidth * 0.12,
    backgroundColor: "white",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: windowHeight * 0.035,
    zIndex: 2,
  },
  moinsBtn: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryGray,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default CheeseCard;
