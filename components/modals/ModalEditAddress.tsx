import React, { useEffect, useState } from "react";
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
import {
  addInfoProfile,
  deleteAddress,
  getAddresses,
  updateAddress,
} from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { NavigationContext } from "@react-navigation/native";
import ModalAddAddress from "./ModalAddAddress";
import ModalNotification from "./ModalNotification";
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
  const [listAddresses, setListAddresses] = useState([]);
  const navigation: any = React.useContext(NavigationContext);
  const [phone, setPhone] = useState("");
  const [modalHiden, setModalHiden] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showDeleteError, setShowDeleteError] = useState(false);
  const [modelHidenAddAddress, setModelHiddenAddAddress] = useState(false);

  const getPhoneNumber = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    if (data) {
      if (typeof parseInt(data) == "number") setPhone(data);
    } else {
      setPhone("");
    }
  };

  const getListAddress = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    getAddresses(data).then((response) => {
      if (response.success) {
        setListAddresses(response.content.addresses);
      }
    });
  };
  const doDeleteAddress = async (id: any) => {
    const phone = await getFromSecureStorage("phoneNumber");
    deleteAddress(id, phone).then((response) => {
      if (response.success) {
        setShowDeleteSuccess(true);
        setListAddresses(response.content.address);
      }
    });
  };

  const doUpdateStatusAddress = async (id) => {
    const phone = await getFromSecureStorage("phoneNumber");

    updateAddress(id, { phoneNumber: phone }).then((response) => {
      if (response.success) {
        setListAddresses(response.content.address);
      }
    });
  };
  const successMessage = (message: any) => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop: "22%",
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          {message}
        </AppText>
      </View>
    );
  };
  const errorMessage = () => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop: 10,
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          unable to add address
        </AppText>
      </View>
    );
  };
  const doAddProfileInfo = (data: any) => {
    addInfoProfile(data).then((response) => {
      console.log(response.success);
      if (response.success) {
        setShowSuccess(true);
      }
    });
  };
  console.log("list addresses ========>", listAddresses);

  useEffect(() => {
    getPhoneNumber();
    getListAddress();
    if(showDeleteSuccess){
      setInterval(() => {
        setShowDeleteSuccess(false)
     } , 4000)
    }
   
  }, [setListAddresses ]);

  return (
    <View
      testID="ModalbackgroundTouch-edit-address-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
        {showSuccess && <ModalNotification message="" title="address added successfulyy" />}
        {showDeleteSuccess && <ModalNotification message="" title="address deleted successfulyy" />}
      <View style={styles.highContainer}>
        <View style={{ alignSelf: "flex-end", height: "5%" }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={[styles.container]}>
          <ListAddress
            data={listAddresses}
            setModelHiddenAddAddress={setModelHiddenAddAddress}
            doDeleteAddress={doDeleteAddress}
            doUpdateStatusAddress={doUpdateStatusAddress}
          />
        </View>
      </View>
      <View>
        <Modal
          visible={modelHidenAddAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalAddAddress
            listAddresses={listAddresses}
            setListAddresses={setListAddresses}
            setModelHiddenAddAddress={setModelHiddenAddAddress}
          />
        </Modal>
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
