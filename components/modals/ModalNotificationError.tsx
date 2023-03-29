import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/AntDesign";
import { useEffect } from "react";

interface props {
  setShowError: (args: boolean) => void;
  title: string;
  message: string;
}
const ModalNotificationError = ({ title, message, setShowError }: props) => {
  useEffect(() => {
    setTimeout(() => {
      setShowError(false);
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <View style={{ width: "80%", marginLeft: 10 }}>
        <AppText fontSize={16} color="red" style={styles.text}>
          {title}
        </AppText>
        <AppText fontSize={14} color="black" style={styles.text}>
          {message.substring(0, 25)}
        </AppText>
      </View>
      <IconClose
        name="closecircleo"
        size={18}
        onPress={() => setShowError(false)}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "70%",
    backgroundColor: "#FFF8EA",
    height: 20,
    position: "absolute",
    zIndex: 2,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "32%",
    alignSelf: "center",
    borderRadius: 20,
    paddingLeft: 5,
    flexDirection: "row",
    paddingHorizontal: 10,
  },
  text: {
    color: "black",
  },
});

export default ModalNotificationError;
