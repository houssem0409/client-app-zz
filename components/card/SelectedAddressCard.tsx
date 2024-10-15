import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import Address from "../../utils/interfaces/Address";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import React from "react";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import Icon from "react-native-vector-icons/Entypo";

interface CAddress {
  addr: Address;
  selectedAddressSelected: boolean;
  setSelectAddressSelected: (args: boolean) => void;
  data: Address[];
  doDeleteSelectedAddress;
  doUpdateStatusAddress: any;
}

const SelectedAddressCard = ({
  addr,
  selectedAddressSelected,
  setSelectAddressSelected,
  data,
  doDeleteSelectedAddress,
  doUpdateStatusAddress,
}: CAddress) => {
  const store = useStore() as Store;
  var ActuelAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const onPressAction = () => {
    console.log("here", data);

    if (data.length > 1) {
      try {
        store.dispatch({
          type: "addressSlice/setAddress",
          payload: {
            selected: addr,
          },
        });
        setSelectAddressSelected(false);
      } catch (error) {
        console.log("error redux store", error);
      }

      return;
    } else {
      setSelectAddressSelected(!selectedAddressSelected);
    }
  };

  const fromStoreAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );

  return (
    <Pressable
      style={[
        fromStoreAddress?.isActuel ? styles.containerN : styles.container,
      ]}
      onPress={() => onPressAction()}
    >
      <View style={styles.addressNameContainer}>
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

      {selectedAddressSelected ? (
        <View style={styles.addressBadgeWrapper}>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => doDeleteSelectedAddress(addr.id)}
          >
            <DeleteIcon
              style={{ alignSelf: "center" }}
              name="delete"
              size={24}
            />
          </Pressable>

          <Pressable
            style={styles.addressCheckBtnWrapper}
            onPress={() => {
              doUpdateStatusAddress(addr.id);
              setSelectAddressSelected(false);
            }}
          >
            <Icon style={{ alignSelf: "center" }} name="check" size={20} />
          </Pressable>
        </View>
      ) : (
        <></>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: themeColors.greenBgAddressSelected,
    borderColor: themeColors.btnGreen,
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },
  containerN: {
    backgroundColor: "#ffff",
    borderColor: "#e1e1e1",
    borderWidth: 1,
    height: WINDOW_HEIGHT * 0.075,
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderRadius: 9,
    marginVertical: 5,
    paddingLeft: 15,
    flexDirection: "row",
  },

  addressNameContainer: {
    alignSelf: "center",
    justifyContent: "flex-start",
    width: "70%",
  },
  deleteBtn: {
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    backgroundColor: "#FFECEC",
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    alignContent: "center",
    paddingHorizontal: 15,
  },
  addressCheckBtnWrapper: {
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    alignContent: "center",
    paddingHorizontal: 15,
    backgroundColor: themeColors.greenBgAddressSelected,
  },
  actionsWrapper: {
    flexDirection: "row",
    height: "100%",
    width: "100%",
  },
  addressBadgeWrapper: {
    width: "100%",
    height: "100%",
    flexDirection: "row",
  },
});

export default SelectedAddressCard;
