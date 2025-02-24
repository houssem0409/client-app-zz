import {
  StyleSheet,
  Dimensions,
  View,
  Pressable,
  KeyboardAvoidingView,
} from "react-native";
import React, { useState } from "react";
import ContactsDataTypes from "../../../utils/interfaces/ContactsDataTypes";
import { useSelector } from "react-redux";
import AppText from "../../Buttons/AppText";
import AppTextInput from "../../Buttons/AppTextInput";
import sendFunds from "../../../services/wallet-steps/send-funds";
import { themeColors } from "../../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { convertToShortNumber } from "../../../utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";

type ConfirmSendFundsPopUpProps = {
  values: {
    fundsToTransfer: string;
    storeAddress: string;
    note: string;
  };
  contactsFromSelector: ContactsDataTypes[];
  handleChange: (arg: string) => void;
  recieverName: string;
  hideConfirmPopUp: () => void;
};

const { width: phoneWidth } = Dimensions.get("window");

const ConfirmSendFundsPopUp = (props: ConfirmSendFundsPopUpProps) => {
  const [loading, setLoading] = useState(false);
  const walletSold: number = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const navigation = React.useContext(NavigationContext);

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1, overflow: "hidden" , width : "auto" , padding : 10 }}
      scrollEnabled={false}
    >
      <View
        style={{
          height: WINDOW_HEIGHT * 0.4,
          width: "100%",
          overflow: "hidden",
        }}
      >
        <View style={styles.descriptionContainer}>
          <AppText
            style={styles.textCenterStyle}
            fontSize={16}
            fontWeight={400}
          >
            Vous allez transférer
          </AppText>
        </View>
        <View style={styles.fundsToTransfertContainer}>
          <AppText
            fontSize={16}
            fontWeight={500}
            style={styles.textCenterStyle}
          >
            Montant :
          </AppText>

          <View
            style={{ flexDirection: "row", marginLeft: 5, overflow: "hidden" }}
          >
            <AppText fontSize={16} fontWeight={400}>
              {props.values.fundsToTransfer.includes(".") ? (
                <AppText color="black" fontSize={16} fontWeight={500}>
                  {props?.values?.fundsToTransfer.split(".")[0]}
                  <AppText color="black" fontSize={12} fontWeight={500}>
                    ,
                    {props?.values?.fundsToTransfer
                      .split(".")[1]
                      .substring(0, 3)}{" "}
                  </AppText>
                </AppText>
              ) : (
                <AppText color="black" fontSize={16} fontWeight={500}>
                  {props?.values?.fundsToTransfer}
                </AppText>
              )}
            </AppText>
          </View>
        </View>
        <View style={styles.totalFundsContainer}>
          <AppText
            fontSize={16}
            fontWeight={500}
            style={styles.textCenterStyle}
          >
            Votre solde :
          </AppText>

          <View style={{ flexDirection: "row", marginLeft: 5 }}>
            <AppText fontSize={16} fontWeight={400}>
              {walletSold == 0 ? (
                <AppText color="green" fontSize={16} fontWeight={500}>
                  0,
                  <AppText color="green" fontSize={12} fontWeight={500}>
                    000
                  </AppText>
                </AppText>
              ) : (
                <AppText color="green" fontSize={16} fontWeight={500}>
                  {typeof walletSold == "number"
                    ? convertToShortNumber(walletSold)
                    : walletSold}
                </AppText>
              )}
            </AppText>
          </View>
          <View style={{ flexDirection: "column" }}>
            <View style={{ height: 100, width: "auto" }}>
              <AppTextInput
                placeholder="Note de transaction"
                onChangeText={props.handleChange}
                value={props.values.note}
                inputStyle={styles.appTextInputStyle}
              />
            </View>
            <View
              style={{
                minWidth: phoneWidth * 0.8,
                height: 50,
                borderRadius: 9,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              {loading ? (
                <View
                  style={{
                    flex: 1,
                  }}
                >
                  <LottieView
                    source={require("./../../../assets/lottie-animations/LoadingAnimation.json")}
                    autoPlay
                    loop
                    style={{
                      alignSelf: "center",
                      height: 40,
                      width: 40,
                      marginHorizontal: 3,
                    }}
                  />
                </View>
              ) : (
                <View style={styles.btnsWrapper}>
                  <Pressable
                    onPress={props.hideConfirmPopUp}
                    style={{
                      width: "45%",
                      backgroundColor: "#F0F0F0",
                      justifyContent: "center",
                      borderRadius: 9,
                    }}
                  >
                    <AppText
                      style={{ alignSelf: "center", textAlign: "center" }}
                    >
                      Refuser
                    </AppText>
                  </Pressable>

                  <Pressable
                    onPress={() =>
                      sendFunds({
                        note: props.values.note,
                        navigation,
                        receiverPublicKey: props.values.storeAddress,
                        amount: parseFloat(props.values.fundsToTransfer),
                        setLoading: setLoading,
                      })
                    }
                    style={{
                      width: "45%",
                      backgroundColor: themeColors.yellowGold,
                      justifyContent: "center",
                      borderRadius: 9,
                    }}
                  >
                    <AppText
                      style={{ alignSelf: "center", textAlign: "center" }}
                    >
                      Accepter
                    </AppText>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </KeyboardAwareScrollView>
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
    width: "100%",
  },
  fundsToTransfertContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 5,
    overflow: "hidden",
  },
  textCenterStyle: {
    textAlign: "center",
  },
  appTextInputStyle: {
    minWidth: phoneWidth * 0.8,
    textAlign: "center",
    height: 60,
    backgroundColor: "#F5F5F5",
    borderRadius: 9,
    marginBottom: 10,
    minHeight: 60,
  },
  btnsWrapper: {
    height: "40%",
    minHeight: 47,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal : 20
  },
});
