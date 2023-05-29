import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Modal } from "react-native";
import IconPencil from "react-native-vector-icons/FontAwesome";

import Icon from "react-native-vector-icons/AntDesign";
import IconBack from "react-native-vector-icons/Entypo";

import { themeColors } from "../utils/Theme/Colors";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import { getProfileInfo } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import Spinner from "react-native-loading-spinner-overlay/lib";
import { DrawerItemList } from "@react-navigation/drawer";
import IconRight from "react-native-vector-icons/Entypo";
import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { onSocketDisconnect } from "../utils/socket/socketEvents";
import ModalResetIngrediants from "../components/modals/ModalResetIngrediants";
import ModalDisconnect from "../components/modals/ModalDisconnect";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { useRoute } from '@react-navigation/native';

export const SettingScreen = ({ navigation }: any): React.ReactElement => {
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [modalDisconnect, setModalDisconnect] = useState(false);
  const isFocused = useIsFocused();
  const { sellingType, networkError, setNetworkError , screenRedirection , setScreenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const route = useRoute();
  const currentScreen = route.name;

  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    getProfileInfo(phone, token)
      .then((response) => {
        if(response.status == 500){
          setScreenRedirection("Settings")
          setNetworkError(true)
          return
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setProfileInfo(response.content.client);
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
  const store = useStore() as Store;

  const numberWithSpaces = (num: string) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };
  const disconnectClick = async () => {
    setModalDisconnect(true);
  };
  const state = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

  useEffect(() => {
    // doGetProfileInfo();
  }, [isFocused]);
  return (
    <View style={{ flex: 1 }}>
      <View testID="profile-screeen-container-test-id" style={styles.container}>
        <Spinner
          visible={loading}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        />
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <View
          style={{
            width: "100%",
            height: "10%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            paddingHorizontal: 5,
          }}
        >
          <Pressable
            testID="Profile-screen-btn-goBack-test-id"
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 1,
            }}
            onPress={() =>{
              sellingType == "delivery" ?

              navigation.navigate("RootPizzaCycle", { screen: "Home" }):
              navigation.navigate("RootPizzaCycle", { screen: "PizzaStore" })
            }

            }
          >
            <IconBack name="chevron-left" size={24} />
          </Pressable>
          <View
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 1,
            }}
          >
            <AppText
              fontSize={18}
              style={{ lineHeight: 27, alignSelf: "center" }}
            >
              Paramètres
            </AppText>
          </View>
          <Pressable
            onPress={() => navigation.navigate("ProfileEdit", profileInfo)}
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 1,
            }}
          ></Pressable>
        </View>
        <View
          style={{
            width: "100%",
            borderWidth: 0.2,
            borderColor: "#F3F3F3",
            marginBottom: 10,
          }}
        />
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Pressable
            disabled={!Boolean(state)}
            style={{
              height: WINDOW_HEIGHT * 0.075,
              width: "95%",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
            onPress={() => navigation.navigate("Profile")}
          >
            <AppText fontSize={16} fontWeight={400}>
              Profile
            </AppText>

            <View>
              <IconRight name="chevron-right" size={24} />
            </View>
          </Pressable>
          <View
            style={{
              height: 1,
              width: "95%",
              backgroundColor: "#100D10",
              opacity: 0.3,
            }}
          />
          {Boolean(state) ? (
            <View
              style={{
                height: WINDOW_HEIGHT * 0.075,
                width: "95%",
                justifyContent: "center",
                alignSelf: "center",
              }}
            >
              <Pressable
                style={{
                  height: WINDOW_HEIGHT * 0.075,
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                onPress={() => navigation.navigate("Commandes")}
              >
                <AppText fontSize={16} fontWeight={400}>
                  Commandes
                </AppText>

                <View>
                  <IconRight name="chevron-right" size={24} />
                </View>
              </Pressable>
              <View
                style={{
                  height: 1,
                  width: "100%",
                  backgroundColor: "#100D10",
                  opacity: 0.3,
                }}
              />
            </View>
          ) : null}
          <Pressable
            style={{
              height: WINDOW_HEIGHT * 0.075,
              width: "95%",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <AppText fontSize={16} fontWeight={400} color="#CFCFCF">
              À propos
            </AppText>

            <View>
              <IconRight name="chevron-right" size={24} color="#CFCFCF" />
            </View>
          </Pressable>
          <View
            style={{
              height: 1,
              width: "95%",
              backgroundColor: "#100D10",
              opacity: 0.3,
            }}
          />
          <Pressable
            style={{
              height: WINDOW_HEIGHT * 0.075,
              width: "95%",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <AppText fontSize={16} fontWeight={400} color="#CFCFCF">
              Politique et conditions d'utilisation
            </AppText>

            <View>
              <IconRight name="chevron-right" size={24} color="#CFCFCF" />
            </View>
          </Pressable>
          <View
            style={{
              height: 1,
              width: "95%",
              backgroundColor: "#100D10",
              opacity: 0.3,
            }}
          />
          {Boolean(state) ? (
            <Pressable
              style={{
                height: WINDOW_HEIGHT * 0.075,
                width: "95%",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => disconnectClick()}
            >
              <AppText fontSize={16} fontWeight={400} color="#CC4242">
                Déconnecter
              </AppText>
            </Pressable>
          ) : (
            <Pressable
              style={{
                height: WINDOW_HEIGHT * 0.075,
                width: "95%",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => navigation.navigate("Login")}
            >
              <AppText fontSize={16} fontWeight={400} color="#CC4242">
                Connecter
              </AppText>
            </Pressable>
          )}
        </View>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={modalDisconnect}
          transparent={true}
          animationType="fade"
        >
          <ModalDisconnect setModalSwitch={setModalDisconnect} />
        </Modal>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    paddingHorizontal: 5,
  },
  viewProfileInfo: {
    height: "15%",
    width: "90%",
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    padding: 10,
    marginTop: 50,
  },
  textProfileInfo: {
    fontSize: 18,
    fontWeight: "700",
  },
  textView: {
    height: WINDOW_HEIGHT * 0.08,
    width: "100%",
    margin: 10,
    justifyContent: "center",
    paddingHorizontal: 5,
    borderRadius: 6,
  },

  textViewWrapper: {
    height: "100%",
    justifyContent: "center",
    padding: 10,
    width: "60%",
    margin: 10,
  },
  editView: {
    height: 25,
    width: 48,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 2,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  textInfo: {
    fontSize: 16,
    margin: 2,
  },
  editText: {
    fontSize: 12,
    fontWeight: "700",
  },
  label: {
    lineHeight: 24,
    color: "black",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
