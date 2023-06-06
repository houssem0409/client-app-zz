import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import React from "react";
import { themeColors } from "../../utils/Theme/Colors";
import IconAnt from "react-native-vector-icons/AntDesign";
import IconInfo from "react-native-vector-icons/Feather";

import AppButton from "../Buttons/AppButton";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import { NavigationContext } from "@react-navigation/native";
import { NavigationList } from "../../utils/interfaces/OrdersStatus";
import { getVerifNetwork } from "../../services/VerifNetwork.service";

interface props {
  setShowModal: (args: boolean) => void;
  title?: string;
  message?: string;
}
const ModalInfo = ({ setShowModal }: props) => {

  const closeModal = () => {
    setShowModal(false);
  };
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View
        style={{
          height: "70%",
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50%",
          alignSelf: "center",
          marginBottom: "20%",
        }}
      >
        <View
          style={{
            height: 182,
            width: 376,
            backgroundColor: "white",
            marginBottom: "90%",
            borderRadius: 16,
            justifyContent: "space-evenly",
          }}
        >
          <View style={{ flex: 1 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconInfo name="info" size={28} style={{ marginRight: 5 }} color="#159B7B" />
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              width: "90%",
              alignSelf: "center",
              marginTop: 10,
            }}
          >
            <AppText
              color="black"
              fontWeight={600}
              fontSize={16}
              style={{
                alignSelf: "center",
                justifyContent: "center",

                textAlign: "center",
              }}
            >
              Ce mode de paiement n'est possible que pour les commandes pour
              livraison
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: "flex-start",
              marginTop: 10,
              marginBottom: 5,
            }}
          >
            <AppButton
              onPress={() => closeModal()}
              title="Compris"
              style={styles.btnSavePressable}
              fontSize={16}
              fontWeigth={700}
              textColor={themeColors.TextColor}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "70%",
    backgroundColor: "#E1F2EE",
    height: 20,
    position: "absolute",
    zIndex: 2,
    justifyContent: "space-evenly",
    alignItems: "center",
    marginTop: "32%",
    alignSelf: "center",
    borderRadius: 20,
    paddingLeft: 5,
    flexDirection: "row",
  },
  text: {
    color: "black",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: "#FFF4DF",
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.yellowGold,
    borderStyle: "solid",
    alignItems: "center",
    borderWidth: 2,
    width: "85%",
    height: "80%",
  },
});

export default ModalInfo;
