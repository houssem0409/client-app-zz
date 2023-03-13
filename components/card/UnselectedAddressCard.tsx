import { Pressable, View, StyleSheet, Text } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Icon from "react-native-vector-icons/AntDesign";
import Address from "../../utils/interfaces/Address";

interface props {
  addr : Address,
  doDeleteAddress: (args : string) => void,
  doUpdateStatusAddress: (args : string) => void
}

const UnselectedAddressCard = ({
  addr,
  doDeleteAddress,
  doUpdateStatusAddress,
}: props) => {
  return (
    <Pressable
      style={styles.container}
      onPress={() => doUpdateStatusAddress(addr.id)}
    >
      <View style={{ width: "90%", alignSelf: "flex-start" }}>
        <AppText fontSize={16} fontWeight={400}>
          {addr.name}
        </AppText>
      </View>
      <Pressable
        style={{
          width: "10%",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
        }}
        onPress={() => doDeleteAddress(addr.id)}
      >
        <Icon style={{ alignSelf: "center" }} name="closecircleo" size={24} />
      </Pressable>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.whiteColor,
    borderColor: themeColors.grayBorderInput,
    borderWidth: 3,
    height: 65,
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 5,
    borderRadius: 6,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
});

export default UnselectedAddressCard;
