import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";

import AppText from "../Buttons/AppText";
import React from "react";
import AnimatedLottieView from "lottie-react-native";

interface props {
  setModalSwitch: (arg: boolean) => void;
  doDeleteAccount: () => void;
  loading: boolean;
}

const ModalSupAccount = ({
  setModalSwitch,
  doDeleteAccount,
  loading,
}: props) => {
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    doDeleteAccount();
  };

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heighContainer}>
        <View style={styles.container}>
          <View style={{ flex: 0.5 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconAnt name="warning" size={16} /> {"  "}
              Attention
            </AppText>
          </View>
          <View style={styles.body}>
            <AppText
              color="black"
              style={styles.textBody}
              fontSize={14}
              fontWeight={400}
            >
              Si vous supprimez votre compte, vous perdrez toutes vos
              informations et vous ne pourrez plus vous connecter avec ce
              compte.{" "}
            </AppText>
            <AppText fontWeight={600}>
              Êtes-vous sûr de vouloir continuer ?
            </AppText>
          </View>
          {loading ? (
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={styles.animationStyle}
            />
          ) : (
            <View style={styles.footer}>
              <Pressable style={styles.btnCancel} onPress={() => doDisAgree()}>
                <AppText color="#fff">Garder le compte</AppText>
              </Pressable>
              <Pressable style={styles.btnConfirm} onPress={() => doAggree()}>
                <AppText color={themeColors.primaryRedColor}>
                  Supprimer le compte
                </AppText>
              </Pressable>
            </View>
          )}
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
    height: "auto",
    minHeight: 300,
    width: 350,
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  body: {
    flex: 1,
    width: "80%",
    maxWidth: "95%",
    alignSelf: "center",
  },
  footer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    width: "100%",
    alignContent: "center",
    alignItems: "center",
    padding: 10,
    minHeight: "10%",
  },
  btnCancel: {
    width: "80%",
    height: "40%",
    backgroundColor: "#159B7B",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    margin: 10,
  },
  btnConfirm: {
    width: "80%",
    height: "40%",
    backgroundColor: "#fff",
    borderColor: themeColors.primaryRedColor,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  textBody: {
    alignSelf: "center",
    justifyContent: "center",
    marginTop: 20,
    textAlign: "center",
  },
  animationStyle: {
    alignSelf: "center",
    width: "80%",
    height: "40%",
    justifyContent: "center",
  },
});

export default ModalSupAccount;
