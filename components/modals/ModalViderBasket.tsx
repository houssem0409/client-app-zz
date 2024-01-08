import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import { useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import React from "react";

interface props {
  setModalSwitch: (arg: boolean) => void;
}

const ModalViderBasket = ({ setModalSwitch }: props) => {
  const store = useStore() as Store;
  const doViderBasket = async () => {
    try {
      store.dispatch({
        type: "orderSlice/delete",
        payload: { selectedPiza: {} },
      });
      setModalSwitch(false);
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    doViderBasket();
  };

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heighContainer}>
        <View style={styles.container}>
          <View style={styles.body}>
            <AppText
              color="black"
              style={styles.txt}
              fontSize={16}
              fontWeight={600}
            >
              Vous êtes sure de vouloir vider le panier ?
            </AppText>
          </View>
          <View style={styles.footer}>
            <Pressable style={styles.btnCancel} onPress={() => doDisAgree()}>
              <AppText>Annuler</AppText>
            </Pressable>
            <Pressable style={styles.btnConfirm} onPress={() => doAggree()}>
              <AppText>Confirmer</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heighContainer: {
    height: "70%",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "50%",
    alignSelf: "center",
    marginBottom: "20%",
  },
  container: {
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
    width: "90%",
    height: "25%",
  },
  body: {
    width: "90%",
    alignSelf: "center",
    marginBottom: 10,
  },
  txt: {
    alignSelf: "center",
    justifyContent: "center",
    marginTop: 20,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  btnCancel: {
    width: "40%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    paddingVertical: 15,
  },
  btnConfirm: {
    width: "40%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
});
export default ModalViderBasket;
