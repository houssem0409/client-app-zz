import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Icon from "react-native-vector-icons/Entypo";
import Address from "../../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
interface props {
  addr: Address;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  selectedAddress: string;
  setSelectedAddress: (args: string) => void;
}

const UnselectedAddressCard = ({
  addr,
  doDeleteAddress,
  doUpdateStatusAddress,
  selectedAddress,
  setSelectedAddress,
}: props) => {
  return (
    <Pressable
      style={styles.container}
      onPress={() => setSelectedAddress(addr?.id)}
    >
      <View
        style={[
          addr.id == selectedAddress ? { width: "70%" } : {},
          styles.addressNameWrapper,
        ]}
      >
        <AppText
          fontSize={14}
          color="#000000"
          fontWeight={400}
          style={{ lineHeight: 24, textAlign: "left" }}
          numberOfLines={1}
        >
          {addr?.name}
        </AppText>
      </View>
      {addr?.id == selectedAddress && (
        <View style={styles.addressBadgeWrapper}>
          <Pressable
            style={styles.deleteBtnWrapper}
            onPress={() => doDeleteAddress(addr.id)}
          >
            <DeleteIcon
              style={{ alignSelf: "center" }}
              name="delete"
              size={24}
            />
          </Pressable>
          <Pressable
            style={styles.addressCheckBtnWrapper}
            onPress={() => doUpdateStatusAddress(addr.id)}
          >
            <Icon style={{ alignSelf: "center" }} name="check" size={20} />
          </Pressable>
        </View>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.whiteColor,
    borderColor: "#F5F5F5",
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
  addressNameWrapper: {
    alignSelf: "center",
    justifyContent: "flex-start",
  },
  addressBadgeWrapper: {
    width: "30%",
    height: "100%",
    flexDirection: "row",
  },
  deleteBtnWrapper: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: "#FFECEC",
  },
  addressCheckBtnWrapper: {
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: themeColors.greenBgAddressSelected,
  },
});

export default UnselectedAddressCard;
