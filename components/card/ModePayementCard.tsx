import AppText from "../Buttons/AppText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import { useSelector } from "react-redux";
import { totalPrice } from "../../utils";
import { NavigationContext } from "@react-navigation/native";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";

interface props {
  setModePayement: (arg: boolean) => void;
  modePayement: boolean;
}

const ModePayementCard = ({ setModePayement, modePayement }: props) => {
  const navigation: any = React.useContext(NavigationContext);

  const [totalCoast, setTotalCoast] = useState<number>(0);

  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);

  const state = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );
  useEffect(() => {
    if (state.length > 0) {
      setTotalCoast(totalPrice(state));
    }
  }, [state]);
  const getPhone = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const doRechargerBtnClick = () => {
    if (stateStatus != "") {
      navigation.navigate("RootWallet");
    } else {
      navigation.navigate("Login");
    }
  };
  return (
    <>
      <Pressable
        style={styles.payerLivraisonWrapper}
        testID="payer-test-btn-id"
      >
        <View style={{ width: "10%" }}>
          <Pressable
            style={[
              modePayement
                ? { backgroundColor: "#1CC87E" }
                : { backgroundColor: "white" },
              styles.checkbox,
            ]}
            onPress={() => setModePayement(true)}
          />
        </View>
        <View style={{ width: "55%", padding: 10 }}>
          <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
            Payer à la livraison
          </AppText>
        </View>
      </Pressable>
      <Pressable
        style={styles.payerWalletWrapper}
        testID="payer-wallet-btn-test-id"
      >
        <View style={{ width: "10%" }}>
          <Pressable
            disabled={sold < totalCoast ? true : false}
            style={[
              modePayement
                ? { backgroundColor: "white" }
                : { backgroundColor: "#1CC87E" },
              styles.checkbox,
            ]}
            onPress={() => setModePayement(false)}
          />
        </View>
        <View style={{ width: "55%", padding: 10 }}>
          <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
            Payer avec votre wallet
          </AppText>
        </View>

        <Pressable
          style={styles.Rechargebtn}
          testID="recharger-btn-test-id"
          onPress={() => doRechargerBtnClick()}
        >
          <AppText fontSize={11} fontWeight={700} style={{ lineHeight: 13 }}>
            Recharger
          </AppText>
        </Pressable>
      </Pressable>
      {sold < totalCoast ? (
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
      ) : (
        <></>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 15,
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
    width: "20%",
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
