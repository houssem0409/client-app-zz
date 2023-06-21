import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Address from "../../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import React from "react";
interface CAddress {
  addr: Address;
  selectedAddressSelected: boolean;
  setSelectAddressSelected: (args: boolean) => void;
  data: Address[];
  doDeleteSelectedAddress;
}

const SelectedAddressCard = ({
  addr,
  selectedAddressSelected,
  setSelectAddressSelected,
  data,
  doDeleteSelectedAddress,
}: CAddress) => {
  const onPressAction = () => {
    if (data.length > 1) {
      return;
    } else {
      setSelectAddressSelected(!selectedAddressSelected);
    }
  };

  return (
    <Pressable style={styles.container} onPress={() => onPressAction()}>
      <View
        style={[
          { alignSelf: "center", justifyContent: "flex-start", width: "85%" },
        ]}
      >
        <AppText
          fontSize={14}
          color="#000000"
          fontWeight={400}
          style={{ lineHeight: 24, textAlign: "left" }}
          numberOfLines={1}
        >
          {addr.name}
        </AppText>
      </View>

      {selectedAddressSelected ? (
        <Pressable
          style={{
            width: "15%",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            backgroundColor: "#FFECEC",
            borderTopRightRadius: 9,
            borderBottomRightRadius: 9,
            alignContent: "center",
            paddingHorizontal: 15,
          }}
          onPress={() => doDeleteSelectedAddress(addr.id)}
        >
          <DeleteIcon style={{ alignSelf: "center" }} name="delete" size={24} />
        </Pressable>
      ) : (
        <></>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.greenBgAddressSelected,
    borderColor: "#159B7B",
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
});

export default SelectedAddressCard;
