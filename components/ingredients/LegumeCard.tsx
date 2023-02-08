import React, {  useState } from "react";
import { Text, StyleSheet, View,  Image } from "react-native";

import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";

const LegumeCard = ({ props, clickedCheese }: any) => {
  const [myQuantity, setMyQuantity] = useState(1);

  return (
    <View>
      <View testID="container" style={styles.container}>
        <View
          style={[
            clickedCheese?.name == props?.name
              ? {
                  backgroundColor: themeColors.secondaryGreen,
                  borderRadius: 5,
                  borderColor: themeColors.primaryGreen,
                  borderStyle: "solid",
                  borderWidth: 4,
                }
              : { backgroundColor: themeColors.primaryGreen },
            styles.wrapper,
          ]}
        >
          <View style={{ height: 40, marginLeft: 5 }}>
            <View>
              <Text testID="legume-name" style={{ fontWeight: "700", fontSize: 14 }}>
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
              <Text testID="legume-price" style={{ fontWeight: "700", fontSize: 14 }}>
                {props?.price} dt
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.wrapperVide}></View>
        <View style={styles.fixedQuantity}>
          <Text style={{color : themeColors.whiteColor}}>{myQuantity}</Text>
        </View>
        <View style={styles.circle}>
          {props.name == "Poivre" || props.name == "Laitue" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/Poivre.png")}
            />
          ) : null}
          {props.name == "Basilic" || props.name == "Carotte" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/Basillic.png")}
            />
          ) : null}
          {props.name == "Champinion" || props.name == "Onion" ? (
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
                zIndex: 3,
                alignSelf: "flex-end",
              }}
              source={require("./../../assets/Champinion.png")}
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
              testID="minusButton-test-id"
              onPress={() => {
                const newQuantity = myQuantity - 1;
                setMyQuantity(newQuantity);
              }}
              title={"-"}
              color={themeColors.primaryGreen}
              textColor={themeColors.TextColor}
              fontSize={18}
              fontWeigth={700}
              style={styles.moinsBtn}
              width="49%"
            />
            <AppText testID="myQuantity" fontSize={18} fontWeight={700}>
              {myQuantity}
            </AppText>
            <AppButton
              testID="plusButton-test-id"
              onPress={() => {
                const newQuantity = myQuantity + 1;
                setMyQuantity(newQuantity);
              }}
              title={"+"}
              color={themeColors.primaryGreen}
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
    borderBottomColor: themeColors.primaryGreen,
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
  fixedQuantity : {
    zIndex : 3,
    position : "absolute",
    height : 28,
    width : 28,
    backgroundColor : "#159B7B",
    justifyContent : "center",
    borderBottomRightRadius : 30,
    borderTopLeftRadius : 5,
    marginTop : 10,
    alignItems : "center"


  },
  moinsBtn: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default LegumeCard;
