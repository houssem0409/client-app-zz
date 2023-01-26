import Checkbox from "expo-checkbox"
import AppText from "../Buttons/AppText"
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  TouchableOpacity,
} from "react-native";


import { Dimensions } from "react-native";
import IconExclamation from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;



const ModePayementCard = () => {

    return(

        <>
          <Pressable style={styles.payerLivraisonWrapper}>
            <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
            <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
              Payer à la livraison
            </AppText>
          </Pressable>
          <Pressable style={styles.payerWalletWrapper}>
            <Checkbox value={false} color="#757575" style={styles.checkbox} />
            <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
              Payer avec votre wallet
            </AppText>
            <Pressable style={styles.Rechargebtn}>
              <AppText
                fontSize={11}
                fontWeight={700}
                style={{ lineHeight: 13 }}
              >
                Recharger
              </AppText>
            </Pressable>
          </Pressable>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              marginHorizontal: 60,
              marginTop: 5,
            }}
          >
            <IconExclamation
              name="exclamationcircle"
              color={themeColors.InsufissantSoldeColor}
              size={14}
            />
            <AppText
              fontSize={12}
              fontWeight={700}
              style={{
                color: themeColors.InsufissantSoldeColor,
                marginLeft: 8,
              }}
            >
              Solde insuffisant
            </AppText>
          </View>
        </>
    )
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      height: "90%",
      width: "100%",
    },
  
    header: {
      height: "12%",
    },
    head: {
      height: "10%",
    },
    orderTitle: {
      height: "10%",
      justifyContent: "center",
      alignItems: "center",
    },
    orderSummarytext: {
      fontSize: 22,
      fontWeight: "700",
    },
    orderidText: {
      fontSize: 14,
      fontWeight: "400",
    },
    pizzaDescription: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: 20,
      width: "100%",
    },
    quantityView: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-evenly",
      width: "25%",
    },
    btnquantity: {
      height: 22,
      width: 22,
      backgroundColor: themeColors.primaryColor,
      justifyContent: "center",
      alignItems: "center",
    },
    textPizzaSize: {
      fontSize: 18,
      fontWeight: "700",
    },
    textPizzaPrice: {
      fontSize: 18,
      fontWeight: "700",
    },
    pizzaQuatityText: {
      fontSize: 18,
      fontWeight: "700",
    },
    deliveryView: {
      display: "flex",
      flexDirection: "row",
      width: "75%",
      justifyContent: "space-between",
      paddingLeft: 15,
      paddingRight: 50,
      paddingTop: 8,
    },
    deliveryText: {
      fontSize: 16,
      color: themeColors.validPayement,
    },
    deliveryPriceText: {
      fontSize: 16,
      color: themeColors.validPayement,
    },
    ViewTotal: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 25,
      paddingTop: 10,
    },
    TotalText: {
      fontSize: 16,
      fontWeight: "400",
      color: themeColors.TextColor,
    },
    TotalTextNumber: {
      fontSize: 20,
      color: themeColors.TextColor,
    },
    checkbox: {
      width: 28,
      height: 28,
      borderRadius: 15,
      backgroundColor: " #1CC87E",
      marginRight: 20,
      marginLeft: 10,
      borderWidth: 2,
      borderStyle: "solid",
      borderColor: "black",
    },
    payerLivraisonWrapper: {
      height: 50,
      width: "85%",
      backgroundColor: themeColors.secondaryColor,
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center",
      marginTop: "5%",
      borderRadius: 7,
      borderWidth: 1,
      borderColor: "black",
    },
    textPayer: {
      fontSize: 14,
      fontWeight: "700",
    },
    payerWalletWrapper: {
      height: 50,
      width: "85%",
      backgroundColor: "#F6F6F6",
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center",
      marginTop: 5,
      borderRadius: 7,
      borderWidth: 1,
      borderColor: "black",
    },
    Rechargebtn: {
      height: 27,
      width: 83,
      backgroundColor: themeColors.secondaryColor,
      borderRadius: 6,
      borderStyle: "solid",
      borderColor: "#707070",
      borderWidth: 1,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: "10%",
    },
    nextbtn: {
      height: 40,
      width: "84%",
      backgroundColor: themeColors.primaryColor,
      justifyContent: "center",
      alignItems: "center",
      alignSelf: "center",
      borderRadius: 6,
      borderWidth: 2,
      borderColor: "black",
    },
    textnextbtn: {
      fontSize: 20,
      lineHeight: 24,
    },
  });
export default ModePayementCard  