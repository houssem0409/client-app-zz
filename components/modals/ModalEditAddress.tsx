import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Modal } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import ListAddress from "../ListAddress";
import {
  deleteAddress,
  getAddresses,
  updateAddress,
} from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import ModalAddAddress from "./addresSol";
import ModalNotification from "./ModalNotification";
import Address from "../../utils/interfaces/Address";
import { useStore } from "react-redux";
import { Store } from "redux";
import ModalNotificationError from "./ModalNotificationError";
import CloseIcon from "react-native-vector-icons/Ionicons";
import AppText from "../Buttons/AppText";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalEditAddress = ({ setModelHiddenAddress }: props) => {
  const store = useStore() as Store;
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const [listAddresses, setListAddresses] = useState<Address[]>([]);
  const [showSuccess, setShowSuccess] = useState<Boolean>(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState<Boolean>(false);
  const [modelHidenAddAddress, setModelHiddenAddAddress] = useState(false);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [actualAddressChoosen, setActualAddressChoosen] =
    useState<boolean>(false);

    

  const getListAddress = async () => {
    const phone: string | null = await getFromSecureStorage("phoneNumber");
    const token: string | null = await getFromSecureStorage("token");
    setLoading(true);
    setListAddresses([])

    getAddresses(phone, token)
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setNetworkError(true);
          setScreenRedirection("Home");
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response?.success) {
          if (Array?.isArray(response?.content?.addresses)) {
            setListAddresses(response?.content?.addresses);
          } else {
            setListAddresses([]);
          }
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const doDeleteAddress = async (id: string) => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    deleteAddress(id, phone, token)
      .then((response) => {
        setLoading(false);

        if (!response?.success && response.status == 500) {
          setLoading(false);
          setScreenRedirection("Home");
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setShowDeleteSuccess(true);
          setListAddresses(response.content.address);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error.message);
      });
  };

  const doUpdateStatusAddress = async (id: string) => {
    setLoading(true)
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    updateAddress(id, { phoneNumber: phone }, token)
      .then((response) => {
        setLoading(false)

        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setListAddresses(response.content.address);
          const selected = response.content.address?.find(
            (addrs: Address) => addrs.isSelected == true
          );

          try {
            const selectedd = { ...selected };
            selectedd.isActuel = false;
            store.dispatch({
              type: "addressSlice/setAddress",
              payload: {
                selected: selectedd,
              },
            });
          } catch (error) {
            console.log("error redux store", error);
          }
          setActualAddressChoosen(false);
        }
      })
      .catch((error) => {
        setLoading(false)

        console.log(error);
      });
  };

  useEffect(() => {
    getListAddress();
    if (showDeleteSuccess) {
      setInterval(() => {
        setShowDeleteSuccess(false);
      }, 4000);
    }
  }, [setListAddresses]);

  const doDeleteSelectedAddress = async (id) => {
    setLoading(true)
    const token: string | null = await getFromSecureStorage("token");
    const phoneNumber: string | null = await getFromSecureStorage(
      "phoneNumber"
    );
    deleteAddress(id, phoneNumber, token)
      .then((response) => {
        setLoading(false)

        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          return;
        }
        if (response.success) {
          setListAddresses([]);

          try {
            const selected = "";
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
        setLoading(false)

        console.log("errorrrrr", error);
      });
  };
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
      {showError ? (
        <ModalNotificationError
          title="error"
          message={errorMessage}
          setShowError={setShowError}
        />
      ) : null}

      <View style={styles.highContainer}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Pressable style={{ flex: 1, height: "100%" }}></Pressable>
          <View style={{ flex: 1, height: 0 }}>
            <View style={{ alignSelf: "center", height: 50 }}>
              <AppText fontSize={18} fontWeight={600}>
                Adresses
              </AppText>
            </View>
          </View>
          <Pressable
            style={{ flex: 1, alignItems: "flex-end" }}
            onPress={() => setModelHiddenAddress(false)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}

          >
            <CloseIcon name="close" size={24} />
          </Pressable>
        </View>

        {loading ? (
          <View style={styles.highContainer}>
            <AnimatedLottieView
              source={require("./.././../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "100%",
                height: "50%",
                justifyContent: "center",
              }}
            />
          </View>
        ) : listAddresses?.length > 0 ? (
          <View style={[styles.container]}>
            <ListAddress
              data={listAddresses}
              setModelHiddenAddAddress={setModelHiddenAddAddress}
              doDeleteAddress={doDeleteAddress}
              doUpdateStatusAddress={doUpdateStatusAddress}
              doDeleteSelectedAddress={doDeleteSelectedAddress}
              actualAddressChoosen={actualAddressChoosen}
              setActualAddressChoosen={setActualAddressChoosen}
              setLoading={setLoading}
            />
          </View>
        ) : (
          <Pressable
            style={{
              height: "50%",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setModelHiddenAddAddress(true)}
          >
            <AppText fontSize={22}>Ajouter une adresse</AppText>
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/AddAnimation.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "50%",
                justifyContent: "center",
                alignItems: "center",
                height : "40%"
              }}
            />
          </Pressable>
        )}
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
  input: {
    height: 65,
    width: "90%",
    alignSelf: "center",
    borderColor: themeColors.grayBorderInput,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 10,
  },
  spinnerTextStyle: {
    color: "#FFF",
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
