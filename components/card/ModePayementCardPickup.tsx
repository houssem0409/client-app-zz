import AppText from "../Buttons/AppText";
import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Modal } from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { useSelector } from "react-redux";
import { totalPrice } from "../../utils";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import ModalInfo from "../modals/ModalInfo";
import { AppContext } from "../../utils/Theme/ThemeContext";
import { themeColors } from "../../utils/Theme/Colors";

interface props {
  setModePayement: (arg: boolean) => void;
  modePayement: boolean;
  deliveryDistance: any;
}

const ModePayementCardPickup = ({
  setModePayement,
  modePayement,
  deliveryDistance,
  loadingPayement
}: any) => {
  const [totalCoast, setTotalCoast] = useState<any>();
  const navigation: any = React.useContext(NavigationContext);
  const [showModalInfo, setShowModalInfo] = useState(false);
  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);
  const stateStatus = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const { sellingType } = useContext(AppContext);
  const state = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  useEffect(() => {
    if (state.length > 0) {
      if (sellingType == "delivery") {
        setTotalCoast(totalPrice(state, deliveryDistance));
      } else {
        setTotalCoast(totalPrice(state, 0));
      }
    }
  }, [state, deliveryDistance]);

  const cashPay = () => {
    setModePayement(true);
  };
  const walletPay = () => {
    setModePayement(false);
  };

  const showInfo = () => {
    setShowModalInfo(true);
  };

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      setShowModalInfo(false)
      
    }
  }, [isFocused]);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        {sold.toFixed(3) < Number(totalCoast) ? (
          <View style={{ width: "48%" }}>
            <Pressable
              onPress={() => {
                stateStatus.toUpperCase() != ""
                  ? navigation.navigate("RootWallet")
                  : navigation.navigate("Login");
              }}
              disabled={loadingPayement}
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
            <View>
              {sold.toFixed(3) < Number(totalCoast) ? (
                <View
                  testID="soldeInsuffissant-test-id"
                  style={styles.soldWrapper}
                >
                  <IconExclamation
                    name="exclamationcircle"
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
          </View>
        ) : (
          <View style={{ width: "48%" }}>
            <Pressable
              onPress={() => walletPay()}
              style={[
                !modePayement
                  ? {
                      backgroundColor: themeColors.secondaryColor,
                    }
                  : { borderColor: themeColors.secondaryColor, borderWidth: 2 },
                styles.cashContainer,
              ]}
            >
              <View style={styles.textContainer}>
                <AppText
                  fontWeight={600}
                  fontSize={12}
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
            disabled={true}
            onPress={() => cashPay()}
            style={[
              modePayement
                ? {
                    backgroundColor: "#EAEAEA",
                    borderColor: "#04E8B1",
                    borderWidth: 2,
                    borderStyle: "solid",
                  }
                : { backgroundColor: "#EAEAEA" },
              styles.cashContainer,
            ]}
          >
            <View style={styles.textContainer}>
              <AppText
                fontWeight={600}
                fontSize={12}
                color="#ACABAB"
                style={{ lineHeight: 16, textAlign: "center", width: "100%" }}
              >
                Payer à la livraison
              </AppText>
            </View>
          </Pressable>

          <View
            testID="soldeInsuffissant-test-id"
            style={{
              display: "flex",
              flexDirection: "row",
              alignSelf: "flex-start",
            }}
          >
            <IconExclamation
              name="exclamationcircle"
              color="#ffff"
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
              color="#ffffff"
            >
              Non autorisé{"  "}
            </AppText>
            <AppText
              fontSize={12}
              fontWeight={600}
              color="#FFDF9F"
              onPress={() => showInfo()}
            >
              Pourquoi ?{" "}
            </AppText>
          </View>
        </View>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal visible={showModalInfo} transparent={true} animationType="fade">
          <ModalInfo
            setShowModal={setShowModalInfo}
            message={
              " Ce mode de paiement n'est possible que pour les commandes pour livraison"
            }
          />
        </Modal>
      </View>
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
    alignItems: "flex-start",
  },
  cashContainer: {
    height: 44,
    width: "100%",
    borderRadius: 500,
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
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  soldWrapper: {
    display: "flex",
    flexDirection: "row",
    alignSelf: "flex-start",
    marginLeft: 20,
  },
});
export default ModePayementCardPickup;
