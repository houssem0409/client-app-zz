import { Text, View, StyleSheet, Modal } from "react-native";
import IconLeft from "react-native-vector-icons/Entypo";
import AppText from "../components/Buttons/AppText";
import React, { useState } from "react";
import RadioButton from "../components/RadioButton";
import { NavigationContext } from "@react-navigation/native";
import { TextInput, TouchableOpacity } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import ModalSupAccount from "../components/modals/ModalSupAccount";
import { deleteAccount } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";
import { Store } from "redux";
import { useStore } from "react-redux";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { onSocketDisconnect } from "../utils/socket/socketEvents";

function DeleteAccount() {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigation: any = React.useContext(NavigationContext);
  const [explanation, setExplanation] = useState("");
  const [showModalSupPermission, setShowModalSupPermission] = useState(false);
  const [loading, setLoading] = useState(false);

  const options = [
    { label: "Un problème est survenu", value: "broken" },
    {
      label: "J'ai des préoccupations concernant la confidentialité",
      value: "privacy",
    },
    { label: "Autres", value: "others" },
  ];
  const { setSellingType, setToggleValue, toggleValue, setNetworkError } =
    React.useContext(AppContext) as AppContextType;

  const store = useStore() as Store;
  const handleDelete = () => {
    setShowModalSupPermission(true);
  };
  const disconnectClick = async () => {
    setSellingType("delivery");

    await deleteFromSecureStorage("token");
    await deleteFromSecureStorage("publicKey");
    await deleteFromSecureStorage("privateKey");
    await deleteFromSecureStorage("accountStatus");
    await deleteFromSecureStorage("phoneNumber");
    await deleteFromSecureStorage("country");

    try {
      const selected = {
        name: "",
        isSelected: true,
        latitude: 35.55,
        longtitude: 10.11,
        id: "",
      };
      store.dispatch({
        type: "addressSlice/setAddress",
        payload: {
          selected,
        },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
    try {
      store.dispatch({
        type: "walletSlice/setSolde",
        payload: 0,
      });
    } catch (error) {
      console.log("errorrrr --------------", error);
    }
    try {
      store.dispatch({
        type: "accountStatusSlice/setStatus",
        payload: { status: "" },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
    try {
      store.dispatch({
        type: "animationImagesSlice/resetAnimationImages",
        payload: {  },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
    try {
      store.dispatch({
        type: "pizzaCatalogueSlice/resetCatalogue",
        payload: {  },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
    onSocketDisconnect();
    setToggleValue(!toggleValue);

    navigation.navigate("Login");
  };
  const doDeleteAccount = async () => {
    setLoading(true);
    const token = await getFromSecureStorage("token");
    const phoneNumber = await getFromSecureStorage("phoneNumber");

    const body = { phoneNumber: phoneNumber, reason: selectedOption };
    deleteAccount(body, token)
      .then((response) => {
        setLoading(false);

        if (response?.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          console.log("error", response?.message);

          return;
        }
        if (response?.success) {
          disconnectClick();
        }
      })
      .catch((error: any) => {
        setLoading(false);
        console.log(error);
      });
  };
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <View style={styles.header}>
          <IconLeft
            name="chevron-left"
            size={24}
            width={"10%"}
            onPress={() => navigation.goBack()}
          />
          <Text style={styles.titleTxt}>Supprimer mon compte</Text>
          <View style={{ width: "10%" }} />
        </View>
        <View style={styles.body}>
          <View style={styles.deleteReasonContent}>
            <AppText style={styles.pQuastion} fontWeight={600}>
              Raisons de la suppression de votre compte :
            </AppText>
          </View>
          <View style={styles.choisesWrapper}>
            {options.map((option) => (
              <RadioButton
                key={option.value}
                label={option.label}
                value={option.value}
                selected={selectedOption === option.value}
                onSelect={setSelectedOption}
              />
            ))}
            <TextInput
              style={styles.input}
              placeholder="Votre explication"
              placeholderTextColor="#C7C7CD"
              value={explanation}
              onChangeText={setExplanation}
              multiline
            />
            <TouchableOpacity
              style={
                selectedOption ? styles.deleteButtonActive : styles.deleteButton
              }
              onPress={handleDelete}
            >
              <Text style={styles.deleteButtonText}>Supprimer</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.footer}></View>
      </View>
      <Modal
        visible={showModalSupPermission}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <ModalSupAccount
          setModalSwitch={setShowModalSupPermission}
          doDeleteAccount={doDeleteAccount}
          loading={loading}
        />
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    height: "10%",
    width: "100%",
    padding: 15,
    flexDirection: "row",
  },
  body: {
    height: "70%",
    width: "100%",
  },
  footer: {
    height: "20%",
    width: "100%",
  },
  titleTxt: {
    marginLeft: 40,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    width: "60%",
  },
  deleteReasonContent: {
    width: "100%",
    padding: 15,
  },
  pQuastion: {
    fontSize: 14,
    fontWeight: "400",
  },
  choisesWrapper: {
    height: "40%",
    width: "90%",
    // backgroundColor: "red",
    padding: 15,
  },
  container: {
    padding: 20,
  },
  input: {
    height: 150,
    borderColor: "#C7C7CD",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    textAlignVertical: "top", // Aligns text at the top for multiline input
  },
  deleteButton: {
    backgroundColor: "#B0B0B0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  deleteButtonActive: {
    backgroundColor: themeColors.primaryRedColor,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});

export default DeleteAccount;
