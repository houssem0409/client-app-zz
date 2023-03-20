import { StyleSheet, Dimensions, View, Pressable } from "react-native";
import React from "react";
import ContactsDataTypes from "../../../utils/interfaces/ContactsDataTypes";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import AppText from "../../Buttons/AppText";
import AppTextInput from "../../Buttons/AppTextInput";
import sendFunds from "../../../services/wallet-steps/send-funds";
import { themeColors } from "../../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";

type ConfirmSendFundsPopUpProps = {
  values: {
    fundsToTransfer: string;
    storeAddress: string;
    note: string;
  };
  contactsFromSelector: ContactsDataTypes[];
  handleChange: (arg: string) => void;
  recieverName: string;
  hideConfirmPopUp : () => void;
};

const { width: phoneWidth } = Dimensions.get("window");

const ConfirmSendFundsPopUp = (props: ConfirmSendFundsPopUpProps) => {
  const walletSold: number = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const navigation = React.useContext(NavigationContext);


  return (
    <>
      <View style={styles.descriptionContainer}>
        <AppText style={styles.textCenterStyle} fontSize={16}>
          "Vous allez transférer le montant
        </AppText>
        <View style={{ flexDirection: "row" }}>
          <AppText
            style={styles.textCenterStyle}
            fontSize={16}
            fontWeight={700}
          >
            {parseFloat(props.values.fundsToTransfer).toFixed(3).split(".")[0]}.
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { lineHeight: 20 }]}
            fontSize={12}
            fontWeight={700}
          >
            {parseFloat(props.values.fundsToTransfer).toFixed(3).split(".")[1]}
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { alignSelf: "flex-start" }]}
            fontSize={10}
            fontWeight={700}
          >
            {"  DT"}
          </AppText>
        </View>
        {props?.recieverName && props?.recieverName.length && (
          <AppText style={styles.textCenterStyle} fontSize={16}>
            au
          </AppText>
        )}
        <AppText style={styles.textCenterStyle} fontSize={16} fontWeight={700}>
          {props?.recieverName}
        </AppText>
      </View>
      <View style={styles.totalFundsContainer}>
        <AppText fontSize={16} style={styles.textCenterStyle}>
          Votre solde :
        </AppText>

        <View style={{ flexDirection: "row", marginLeft: 5 }}>
          <AppText
            style={styles.textCenterStyle}
            fontSize={16}
            fontWeight={700}
          >
            {walletSold.toFixed(3).split(".")[0]}.
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { lineHeight: 20 }]}
            fontSize={12}
            fontWeight={700}
          >
            {walletSold.toFixed(3).split(".")[1]}
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { alignSelf: "flex-start" }]}
            fontSize={10}
            fontWeight={700}
          >
            {"  DT"}
          </AppText>
        </View>
      </View>
      <View style={styles.fundsToTransfertContainer}>
        <AppText style={styles.textCenterStyle}>
          "Montant du transfert :
        </AppText>

        <View style={{ flexDirection: "row", marginLeft: 5 }}>
          <AppText
            style={styles.textCenterStyle}
            fontSize={16}
            fontWeight={700}
          >
            {parseFloat(props.values.fundsToTransfer).toFixed(3).split(".")[0]}.
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { lineHeight: 20 }]}
            fontSize={12}
            fontWeight={700}
          >
            {parseFloat(props.values.fundsToTransfer).toFixed(3).split(".")[1]}
          </AppText>
          <AppText
            style={[styles.textCenterStyle, { alignSelf: "flex-start" }]}
            fontSize={10}
            fontWeight={700}
          >
            {"  DT"}
          </AppText>
        </View>
      </View>
      <AppTextInput
        placeholder="Note de transaction"
        onChangeText={props.handleChange}
        value={props.values.note}
        inputStyle={styles.appTextInputStyle}
      />
      <View
        style={{
          height: "40%",
          width: "100%",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pressable
          onPress={() =>  sendFunds({
            note: props.values.note,
            navigation,
            receiverPublicKey: props.values.storeAddress,
            amount: parseFloat(props.values.fundsToTransfer),
          })}
          style={{
            height: "50%",
            width: "30%",
            backgroundColor: themeColors.yellowGold,
            justifyContent: "center",
            borderRadius : 6
          }}
        >
          <AppText style={{ alignSelf: "center", textAlign: "center" }}>
            Accepter
          </AppText>
        </Pressable>
        <Pressable
        onPress={props.hideConfirmPopUp}
          style={{
            height: "50%",
            width: "30%",
            backgroundColor: "#F0F0F0",
            justifyContent: "center",
            
          }}
        >
          <AppText style={{ alignSelf: "center", textAlign: "center" }}>
            Refuser
          </AppText>
        </Pressable>
      </View>
    </>
  );
};

export default ConfirmSendFundsPopUp;

const styles = StyleSheet.create({
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  totalFundsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 15,
  },
  fundsToTransfertContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 5,
  },
  textCenterStyle: {
    textAlign: "center",
  },
  appTextInputStyle: {
    marginTop: 15,
    minWidth: phoneWidth * 0.8,
    textAlign: "center",
  },
});
