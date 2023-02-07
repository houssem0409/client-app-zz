import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  View,
  TextInput,
  Pressable,
  Modal,
  TouchableOpacity,
} from "react-native";

import MapView from "react-native-maps";
import { Icon } from "react-native-vector-icons/Icon";
import PlusIcon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import AppTextInput from "../Buttons/AppTextInput";
import AppButton from "../Buttons/AppButton";
import { ScrollView } from "react-native-gesture-handler";
import ListAddress from "../ListAddress";
import AddAddress from "../AddAddress";
export const data = [
  { address: "N452 Rue Coted'Azure Sahloul 4000", selected: true },
  { address: "N452 Rue Coted'Azure Sahloul 4000", selected: false },
  { address: "N452 Rue Coted'Azure Sahloul 4000", selected: false },
];
const UselessTextInput = (props: any) => {
  return (
    <TextInput
      {...props} // Inherit any props passed to it; e.g., multiline, numberOfLines below
      editable
      maxLength={40}
    />
  );
};
const ModalEditAddress = ({
  setModelHiddenAddress,
  modelHiddenAddress,
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");

  const [isAddAddress, setIsAddAddress] = useState(false);
  return (
    <View
      testID="ModalbackgroundTouch-edit-address-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.highContainer}>
        <View style={{ alignSelf: "flex-end", height: "5%" }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={[styles.container]}>
          {isAddAddress ? <AddAddress setIsAddAddress={setIsAddAddress} /> : <ListAddress data={data}  setIsAddAddress={setIsAddAddress} />}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "85%",
  },
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "90%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  modalWrapper: { height: "50%", width: "100%" },
  addressText: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 18,
    marginBottom: 5,
  },
  btnSavePressable: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,

    borderRadius: 6,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
  },
  btnSaveText: {
    fontSize: 20,
    fontWeight: "700",
    color: themeColors.whiteColor,
  },
  input: {
    height: 65,
    width: "90%",
    alignSelf: "center",
    borderColor: themeColors.grayBorderInput,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 10,
  },
  highContainer: {
    marginTop: "30%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "95%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
  },
});
export default ModalEditAddress;
