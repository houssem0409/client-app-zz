import { Pressable, View, StyleSheet } from "react-native";
import Address from "../../utils/interfaces/Address";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

interface CAddress {
  add : Address
}

const SelectedAddressCard = ({ add }: CAddress) => {
  return (
    <View>
      <AppText
        fontSize={14}
        fontWeight={700}
        color={themeColors.grayBorderInput}
      >
        adresse sélectionné
      </AppText>
      <Pressable style={styles.container}>
        <View>
          
        </View>
        <AppText fontSize={16} fontWeight={400}>
          {add.name}
        </AppText>
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.greenBgAddressSelected,
    borderColor: "#159B7B",
    borderWidth: 3,
    height: 65,
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 5,
    borderRadius: 6,
    marginTop: 5,
    paddingLeft: 15,
  },
});

export default SelectedAddressCard;
