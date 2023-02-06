import Checkbox from "expo-checkbox";
import AppText from "../Buttons/AppText";
import React from "react";
import {
  StyleSheet,
  View,
  Pressable,
  
} from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";


const ModePayementCard = () => {
  return (
    <>
      <Pressable style={styles.payerLivraisonWrapper} testID="payer-test-btn-id">
        <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
        <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
          Payer à la livraison
        </AppText>
      </Pressable>
      <Pressable style={styles.payerWalletWrapper} testID="payer-wallet-btn-test-id">
        <Checkbox value={false} color="#757575" style={styles.checkbox} />
        <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
          Payer avec votre wallet
        </AppText>
        <Pressable style={styles.Rechargebtn} testID="recharger-btn-test-id">
          <AppText fontSize={11} fontWeight={700} style={{ lineHeight: 13 }}>
            Recharger
          </AppText>
        </Pressable>
      </Pressable>
      <View
        testID="soldeInsuffissant-test-id"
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
            color: themeColors.cancelOrder,
            marginLeft: 8,
          }}
          color={themeColors.cancelOrder}
        >
          Solde insuffisant
        </AppText>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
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
    backgroundColor: themeColors.ingrediantCompositionColor,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: "5%",
    borderRadius: 7,
    borderWidth: 1,
    borderColor: themeColors.ingrediantCompositionColor,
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
  },
  Rechargebtn: {
    height: 27,
    width: 83,
    backgroundColor: themeColors.whiteColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: "#707070",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "10%",
  },
});
export default ModePayementCard;
