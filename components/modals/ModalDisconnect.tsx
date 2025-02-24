import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";
import { useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { onSocketDisconnect } from "../../utils/socket/socketEvents";
import deleteFromSecureStorage from "../../utils/secure-storage/deleteFromSecureStorage";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import { CommonActions } from "@react-navigation/native";

interface props {
  setModalSwitch: (arg: boolean) => void;
}

const ModalDisconnect = ({ setModalSwitch }: props) => {
  const { setSellingType, setToggleValue, toggleValue } = React.useContext(
    AppContext
  ) as AppContextType;
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;
  const doViderBasket = async () => {
    try {
      store.dispatch({
        type: "orderSlice/delete",
        payload: { selectedPiza: {} },
      });
      setModalSwitch(false);
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const disconnectClick = async () => {
    setSellingType("delivery");

    await deleteFromSecureStorage("token");
    await deleteFromSecureStorage("publicKey");
    await deleteFromSecureStorage("privateKey");
    await deleteFromSecureStorage("accountStatus");
    await deleteFromSecureStorage("phoneNumber");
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

    doViderBasket()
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
    setModalSwitch(false);
    onSocketDisconnect();
    setToggleValue(!toggleValue);

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Login" }],
      })
    );
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    disconnectClick();
  };

  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heighContainer}>
        <View style={styles.container}>
          <View style={{ flex: 0.5 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconAnt name="warning" size={16} /> {"  "}
              SE DÉCONNECTER
            </AppText>
          </View>
          <View style={styles.body}>
            <AppText
              color="black"
              style={styles.textBody}
              fontSize={14}
              fontWeight={400}
            >
              Voulez-vous vraiment vous déconnecter ?
            </AppText>
          </View>
          <View style={styles.footer}>
            <Pressable style={styles.btnCancel} onPress={() => doDisAgree()}>
              <AppText>Annuler</AppText>
            </Pressable>
            <Pressable style={styles.btnConfirm} onPress={() => doAggree()}>
              <AppText>Confirmer</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  heighContainer: {
    height: "70%",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "50%",
    alignSelf: "center",
    marginBottom: "20%",
  },
  container: {
    height: 200,
    width: 350,
    backgroundColor: "white",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  body: {
    flex: 1,
    width: "80%",
    alignSelf: "center",
  },
  footer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  btnCancel: {
    width: "40%",
    height: "60%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  btnConfirm: {
    width: "40%",
    height: "60%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  textBody: {
    alignSelf: "center",
    justifyContent: "center",
    marginTop: 20,
    textAlign: "center",
  },
});

export default ModalDisconnect;
