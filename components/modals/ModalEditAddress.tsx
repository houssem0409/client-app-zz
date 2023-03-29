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
import Address from "../../utils/interfaces/Address";
import { useStore } from "react-redux";
import { Store } from "redux";
interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalEditAddress = ({ setModelHiddenAddress }: props) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  const store = useStore() as Store;

  const [listAddresses, setListAddresses] = useState<Address[]>([]);
  const [phone, setPhone] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState<Boolean>(false);
  const [showError, setShowError] = useState<Boolean>(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState<Boolean>(false);
  const [showDeleteError, setShowDeleteError] = useState<Boolean>(false);
  const [modelHidenAddAddress, setModelHiddenAddAddress] = useState(false);

  const getPhoneNumber = async () => {
    const data: string = await getFromSecureStorage("phoneNumber");
    const token: string = await getFromSecureStorage("token");
    if (data) {
      if (typeof parseInt(data) == "number") setPhone(data);
    } else {
      setPhone("");
    }
  };

  const getListAddress = async () => {
    const data: string = await getFromSecureStorage("phoneNumber");
    const token: any = await getFromSecureStorage("token");

    getAddresses(data, token)
      .then((response) => {
        if (response.success) {
          if (response.content.addresses) {
            setListAddresses(response.content.addresses);
          } else {
            setListAddresses([]);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doDeleteAddress = async (id: string) => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    deleteAddress(id, phone, token)
      .then((response) => {
        if (response.success) {
          setShowDeleteSuccess(true);
          setListAddresses(response.content.address);
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  const doUpdateStatusAddress = async (id: string) => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    updateAddress(id, { phoneNumber: phone }, token)
      .then((response) => {
        if (response.success) {
          setListAddresses(response.content.address);
          const selected = response.content.address?.find(
            (addrs: any) => addrs.isSelected == true
          );

          try {
            store.dispatch({
              type: "addressSlice/setAddress",
              payload: {
                selected,
              },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getPhoneNumber();
    getListAddress();
    if (showDeleteSuccess) {
      setInterval(() => {
        setShowDeleteSuccess(false);
      }, 4000);
    }
  }, [setListAddresses]);

  return (
    <View
      testID="ModalbackgroundTouch-edit-address-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      {showSuccess && (
        <ModalNotification
          title="success"
          message="address added successfulyy"
          setShowSuccess={setShowSuccess}
        />
      )}
      {showDeleteSuccess && (
        <ModalNotification
          title="success"
          message="address deleted successfulyy"
          setShowSuccess={setShowDeleteSuccess}
        />
      )}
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
