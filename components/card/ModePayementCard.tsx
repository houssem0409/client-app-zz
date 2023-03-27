import AppText from "../Buttons/AppText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";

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
  const cashPay = () => {
    setModePayement(true);
  };
  const walletPay = () => {
    setModePayement(false);
  };

  return (
    <View>
      <View style={styles.container}>
        <Pressable
          style={[
            modePayement
              ? {
                  backgroundColor: "#FFF0D2",
                  borderColor: "#F2D290",
                  borderWidth: 2,
                  borderStyle: "solid",
                }
              : { backgroundColor: "#F9F9F9" },
            styles.cashContainer,
          ]}
        >
          <Pressable style={styles.iconContainer} onPress={() => cashPay()}>
            <Image
              style={{ height: "70%", width: "70%", resizeMode: "contain" }}
              source={require("./../../assets/give-money.png")}
            />
          </Pressable>
          <Pressable style={styles.textContainer}>
            <AppText fontWeight={700} fontSize={12} style={{ lineHeight: 16 }}>
              Payer à la livraison
            </AppText>
          </Pressable>
        </Pressable>
        <Pressable
          style={[
            !modePayement
              ? {
                  backgroundColor: "#FFF0D2",
                  borderColor: "#F2D290",
                  borderWidth: 2,
                  borderStyle: "solid",
                }
              : { backgroundColor: "#F9F9F9" },
            styles.cashContainer,
          ]}
        >
          <Pressable style={styles.iconContainer} onPress={() => walletPay()}>
            <Image
              style={{ height: "70%", width: "70%", resizeMode: "contain" }}
              source={require("./../../assets/VectorWallet.png")}
            />
          </Pressable>
          <Pressable style={styles.textContainer}>
            <AppText fontWeight={700} fontSize={12} style={{ lineHeight: 16 }}>
              Payer par wallet
            </AppText>
          </Pressable>
        </Pressable>
      </View>
      {sold < totalCoast ? (
        <View
          testID="soldeInsuffissant-test-id"
          style={{
            display: "flex",
            flexDirection: "row",
            alignSelf: "flex-end",
            marginRight: 40,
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
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    height: "70%",
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cashContainer: {
    height: "90%",
    width: "48%",
    borderRadius: 7,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    height: "100%",
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    height: "100%",
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
  },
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
