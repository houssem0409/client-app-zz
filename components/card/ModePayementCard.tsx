import AppText from "../Buttons/AppText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import { useSelector } from "react-redux";
import { totalPrice } from "../../utils";

interface props {
  setModePayement: (arg: boolean) => void;
  modePayement: boolean;
}

const ModePayementCard = ({ setModePayement, modePayement }: props) => {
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
          onPress={() => cashPay()}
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
          <View style={styles.iconContainer}>
            <Image
              style={{ height: "70%", width: "70%", resizeMode: "contain" }}
              source={require("./../../assets/give-money.png")}
            />
          </View>
          <View style={styles.textContainer}>
            <AppText fontWeight={700} fontSize={12} style={{ lineHeight: 16 }}>
              Payer à la livraison
            </AppText>
          </View>
        </Pressable>
        <Pressable
          onPress={() => walletPay()}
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
          <View style={styles.iconContainer}>
            <Image
              style={{ height: "60%", width: "60%", resizeMode: "contain" }}
              source={require("./../../assets/VectorWallet.png")}
            />
          </View>
          <View style={styles.textContainer}>
            <AppText fontWeight={700} fontSize={12} style={{ lineHeight: 16 }}>
              Payer par wallet
            </AppText>
          </View>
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
});
export default ModePayementCard;
