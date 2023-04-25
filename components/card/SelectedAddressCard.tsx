import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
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
        fontSize={16}
        fontWeight={400}

        color={themeColors.TextColor}
      >
        Adresse sélectionné
      </AppText>
      <Pressable style={styles.container}>
        <View>
          
        </View>
        <AppText fontSize={14} fontWeight={400}>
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
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 5,
    borderRadius: 9,
    marginTop: 5,
    height: WINDOW_HEIGHT * 0.075,

    paddingLeft: 15,
  },
});

export default SelectedAddressCard;
