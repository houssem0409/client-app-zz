import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/AntDesign";
import { useEffect } from "react";
import { themeColors } from "../../utils/Theme/Colors";
import React from "react";

interface props {
  setShowSuccess: (args: boolean) => void;
  title: string;
  message: string;
}
const ModalNotification = ({ title, message, setShowSuccess }: props) => {
  useEffect(() => {
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <AppText fontSize={16} color={themeColors.btnGreen} style={styles.text}>
          {title}
        </AppText>
        <AppText fontSize={14} color="black" style={styles.text}>
          {message}
        </AppText>
      </View>
      <IconClose
        name="closecircleo"
        size={18}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={() => setShowSuccess(false)}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "80%",
    backgroundColor: themeColors.quaternary,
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
  content: {
    width: "80%",
    marginLeft: 10,
  },
});

export default ModalNotification;
