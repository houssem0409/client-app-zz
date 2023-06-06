import AppText from "../Buttons/AppText";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Image, Modal } from "react-native";

import IconExclamation from "react-native-vector-icons/AntDesign";
import { useSelector } from "react-redux";
import { totalPrice } from "../../utils";
import { NavigationContext } from "@react-navigation/native";
import ModalSwitch from "../modals/ModalSwitch";
import ModalInfo from "../modals/ModalInfo";

interface props {
  setModePayement: (arg: boolean) => void;
  modePayement: boolean;
  deliveryDistance: any;
}

const ModePayementCardPickup = ({
  setModePayement,
  modePayement,
  deliveryDistance,
}: props) => {
  const [totalCoast, setTotalCoast] = useState<any>();
  const navigation: any = React.useContext(NavigationContext);
  const [checked, setChecked] = React.useState("first");
  const [showModalInfo, setShowModalInfo] = useState(false);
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

  const showInfo = () => {
    setShowModalInfo(true);
  };
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        {sold < totalCoast ? (
          // <View style={styles.cashContainer}>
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
            <View>
              {sold < totalCoast ? (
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
            {/* <View style={styles.iconContainer}>
            <RadioButton
              value="first"
              status={modePayement ? "checked" : "unchecked"}
              onPress={() => setChecked("first")}
            />
          </View> */}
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
          <ModalInfo setShowModal={setShowModalInfo} />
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
    // flexDirection: "row",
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
});
export default ModePayementCardPickup;
