import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";
import { useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import React from "react";

interface props {
  setModalSwitch: (arg: boolean) => void;
}

const ModalResetIngrediants = ({ setModalSwitch  }: props) => {
  const store = useStore() as Store;
  const resetStore = () => {
    try {
      store.dispatch({
        type: "basketSlice/reset",
        payload: { selectedPiza: {} },
      });
    } catch (error) {
      console.log("error redux store", error);
    } finally {
      setModalSwitch(false);
    }
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    resetStore();
  };

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heightContainer}>
        <View style={styles.container}>
          <View style={{ flex: 0.5 }}>
            <AppText color="red" fontSize={16} style={styles.txt}>
              <IconAnt name="warning" size={16} /> {"  "}
              Réinitialiser topping!
            </AppText>
          </View>
          <View style={styles.body}>
            <AppText
              color="black"
              style={styles.bodyTxt}
              fontSize={14}
              fontWeight={400}
            >
              Vous allez réinitialiser la garniture. vous voulez continuer?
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
  heightContainer: {
    height: "70%",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "50%",
    alignSelf: "center",
    marginBottom: "20%",
  },
  container: {
    height: 200,
    width: 350,
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  body: {
    flex: 1,
    width: "80%",
    alignSelf: "center",
  },
  bodyTxt: {
    alignSelf: "center",
    justifyContent: "center",
    marginTop: 20,
    textAlign: "center",
  },
  footer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  btnCancel: {
    width: "40%",
    height: "60%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  btnConfirm: {
    width: "40%",
    height: "60%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  txt: {
    alignSelf: "center",
    marginTop: 20,
    lineHeight: 18,
  },
});

export default ModalResetIngrediants;
