import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/AntDesign";

interface props {
    setShowError: (args: boolean) => void;
  title: string;
}
const ModalNotificationError = ({ title, setShowError }: props) => {
  return (
    <View style={styles.container}>
      <AppText fontSize={14} color="red" style={styles.text}>
        {title}{" "}
      </AppText>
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
    backgroundColor: "#FFE7E7",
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
});

export default ModalNotificationError;
