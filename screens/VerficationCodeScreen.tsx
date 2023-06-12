import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Pressable,
  ImageBackground,
} from "react-native";
import ConfirmCode from "../components/ConfirmCode";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import Icon from "react-native-vector-icons/AntDesign";
import { NavigationContext } from "@react-navigation/native";

export const VerficationCodeScreen = ({ route }: any) => {
  const { phoneNumber } = Boolean(route?.params) ? route?.params : "58621294";
  const navigation: any = React.useContext(NavigationContext);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  return (
    <ImageBackground
      resizeMode="cover"
      style={{
        justifyContent: "center",
        flex: 1,
        height: "100%",
      }}
      source={require("./../assets/VerificationBgg.png")}
    >
      <View
        testID="VerificationCode-container-test-id"
        style={styles.container}
      >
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
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <Pressable style={styles.viewtext} onPress={() => navigation.goBack()}>
          <Icon name="left" size={18} />
        </Pressable>
        <View testID="VerificationCode-header-test-id" style={styles.header}>
          <View style={styles.ViewLogo}>
            {/* <Image
            style={styles.Logo}
            source={require("./../assets/PizzaFactoryLogo.png")}
          /> */}
          </View>
        </View>
        <View testID="VerificationCode-body-test-id" style={styles.boddy}>
          <View style={styles.viewinput}>
            <ConfirmCode
              phoneNumber={phoneNumber}
              setShowError={setShowError}
              setShowSuccess={setShowSuccess}
              setErrorMessage={setErrorMessage}
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#fff",
    height: "100%",
  },
  header: {
    width: "100%",
    height: "25%",
  },
  boddy: {
    width: "100%",
    height: "60%",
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
    height: "10%",
    justifyContent: "center",
    alignItems: "flex-start",
    marginLeft: 10,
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
