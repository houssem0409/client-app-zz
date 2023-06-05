import AppText from "../Buttons/AppText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { useSelector } from "react-redux";
import { totalPrice } from "../../utils";
import { NavigationContext } from "@react-navigation/native";

interface props {
  setModePayement: (arg: boolean) => void;
  modePayement: boolean;
  deliveryDistance: any;
}

const ModePayementCard = ({
  setModePayement,
  modePayement,
  deliveryDistance,
}: props) => {
  const [totalCoast, setTotalCoast] = useState<any>();
  const navigation: any = React.useContext(NavigationContext);

  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const state = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );
  useEffect(() => {
    if (state.length > 0) {
      setTotalCoast(totalPrice(state, deliveryDistance));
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
        {sold < totalPrice(state, deliveryDistance) ? (
          <View style={{ width: "48%" }}>
            <Pressable
              onPress={() => {
                stateStatus.toUpperCase() != ""
                  ? navigation.navigate("RootWallet")
                  : navigation.navigate("Login");
              }}
              style={[
                !modePayement
                  ? {
                      backgroundColor: "#FFAAAA",
                      borderStyle: "solid",
                    }
                  : { backgroundColor: "#FFAAAA" },
                styles.cashContainer,
              ]}
            >
              <View style={styles.textContainer}>
                <AppText
                  fontWeight={600}
                  fontSize={12}
                  style={{ lineHeight: 16, width: "100%", textAlign: "center" }}
                >
                  Recharger
                </AppText>
              </View>
            </Pressable>
            {sold < totalPrice(state, deliveryDistance) ? (
              <View
                testID="soldeInsuffissant-test-id"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignSelf: "flex-start",
                  marginLeft: 20,
                }}
              >
                <IconExclamation
                  name="exclamation"
                  color="#FFDF9F"
                  size={14}
                  style={{ alignSelf: "center" }}
                />
                <AppText
                  fontSize={12}
                  fontWeight={600}
                  style={{
                    color: "#FFDF9F",
                    marginLeft: 8,
                  }}
                  color="#FFDF9F"
                >
                  Solde insuffisant
                </AppText>
              </View>
            ) : (
              <></>
            )}
          </View>
        ) : (
          <View style={{ width: "48%" }}>
            <Pressable
              onPress={() => walletPay()}
              style={[
                !modePayement
                  ? {
                      backgroundColor: "#FEBF3F",
                    }
                  : { borderColor: "#FEBF3F", borderWidth: 2 },
                styles.cashContainer,
              ]}
            >
              <View style={styles.textContainer}>
                <AppText
                  fontWeight={600}
                  fontSize={12}
                  color={!modePayement ? "#000" : "#FEBF3F"}
                  style={{ lineHeight: 16, width: "100%", textAlign: "center" }}
                >
                  Payer par wallet
                </AppText>
              </View>
            </Pressable>
          </View>
        )}
        <View style={{ width: "48%" }}>
          <Pressable
            onPress={() => cashPay()}
            style={[
              modePayement
                ? {
                    backgroundColor: "#FEBF3F",
                  }
                : { borderColor: "#FEBF3F", borderWidth: 2 },
              styles.cashContainer,
            ]}
          >
            <View style={styles.textContainer}>
              <AppText
                fontWeight={600}
                fontSize={12}
                color={modePayement ? "#000" : "#FEBF3F"}
                style={{ lineHeight: 16, textAlign: "center", width: "100%" }}
              >
                Payer à la livraison
              </AppText>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    height: "67%",
    width: "90%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cashContainer: {
    height: 44,
    width: "100%",
    borderRadius: 500,
    flexDirection: "row",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    height: "100%",
    width: "20%",
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    height: "100%",
    width: "80%",
    alignItems: "center",
    justifyContent: "center",
  },
});
export default ModePayementCard;
