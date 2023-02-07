import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

const UnselectedAddressCard = ({ addr }: any) => {
  return (
    <Pressable
      style={styles.container}
    >
      <AppText fontSize={16} fontWeight={400}>
        {addr.address}
      </AppText>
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
      },
 
  });

export default UnselectedAddressCard;
