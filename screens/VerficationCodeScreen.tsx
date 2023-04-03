import React, { useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import AppText from "../components/Buttons/AppText";
import ConfirmCode from "../components/ConfirmCode";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";

export const VerficationCodeScreen = ({ route }: any) => {
  const { phoneNumber } = route.params;
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  return (
    <View testID="VerificationCode-container-test-id" style={styles.container}>
       {showSuccess ? (
        <ModalNotification
          title="success"
          message="verification done"
          setShowSuccess={setShowSuccess}
        />
      ) : null}
      {showError ? (
        <ModalNotificationError
          title="error"
          message="code de verification incorrect"
          setShowError={setShowError}
        />
      ) : null}
      <View testID="VerificationCode-header-test-id" style={styles.header}>
        <View style={styles.ViewLogo}>
          <Image
            style={styles.Logo}
            source={require("./../assets/PizzaFactoryLogo.png")}
          />
        </View>
      </View>
      <View testID="VerificationCode-body-test-id" style={styles.boddy}>
        <View style={styles.viewtext}>
          <AppText fontSize={16} fontWeight={400}>
            Entrer le code de vérification
          </AppText>
        </View>
        <View style={styles.viewinput}>
          <ConfirmCode phoneNumber={phoneNumber} setShowError={setShowError} setShowSuccess={setShowSuccess}/>
        </View>
      </View>
      <View testID="VerificationCode-footer-test-id" style={styles.footer}>
        <View style={styles.viewpolicy}>
          <View
            style={{ borderBottomColor: "#A2A2A2", borderBottomWidth: 2 }}
          />
          <View style={styles.policy}>
            <AppText>Terms of use</AppText>
            <AppText>Privacy Policy</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
  },
  header: {
    width: "100%",
    height: "33%",
  },
  boddy: {
    width: "100%",
    height: "34%",
  },
  footer: {
    width: "100%",
    height: "33%",
    justifyContent: "flex-end",
  },
  ViewLogo: {
    justifyContent: "flex-end",
    alignSelf: "center",
    height: 180,
    width: 180,
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 180,
    width: 180,
    resizeMode: "contain",
  },
  viewtext: {
    display: "flex",
    height: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
  viewinput: {
    display: "flex",
    flexDirection: "row",
    height: "50%",
    alignItems: "center",
    justifyContent: "space-evenly",
  },

  policy: {
    height: 30,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 12,
  },
  viewpolicy: {},
  textenter: {
    fontSize: 16,
  },
});
