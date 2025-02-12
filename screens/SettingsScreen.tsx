import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Modal,
  Linking,
  Platform,
  Alert,
} from "react-native";

import IconBack from "react-native-vector-icons/Entypo";

import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import { useIsFocused } from "@react-navigation/native";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import IconRight from "react-native-vector-icons/Entypo";
import { useSelector } from "react-redux";
import ModalDisconnect from "../components/modals/ModalDisconnect";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { check, request, PERMISSIONS, RESULTS } from "react-native-permissions";
import { Text, Button } from "react-native";
import * as Notifications from "expo-notifications";
export const SettingScreen = ({ navigation }: any): React.ReactElement => {
  const [modalDisconnect, setModalDisconnect] = useState(false);
  const isFocused = useIsFocused();
  const { sellingType } = React.useContext(AppContext) as AppContextType;
  const [notificationStatus, setNotificationStatus] = useState<string | null>(
    null
  );
  const disconnectClick = async () => {
    setModalDisconnect(true);
  };
  const state = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const storeSelected = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store?.publicKey
  );
  const handlePress = () => {
    const url = "https://pizzaie.com/privacy-policy"; // Replace with your desired URL
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL: ", err)
    );
  };
  const handlePressSite = () => {
    const url = "https://pizzaie.com"; // Replace with your desired URL
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL: ", err)
    );
  };

  useEffect(() => {
    const fetchPermissionStatus = async () => {
      const { status } = await Notifications.getPermissionsAsync();
      setNotificationStatus(status);
    };
    fetchPermissionStatus();
  }, []);

  const openSettings = () => {
    Alert.alert(
      "Notification Permission",
      "You have denied notifications. Please enable them in settings.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Open Settings", onPress: () => Linking.openSettings() },
      ]
    );
  };

  const handleRequestPermission = async () => {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      const { status: newStatus } =
        await Notifications.requestPermissionsAsync();
      setNotificationStatus(newStatus);

      if (newStatus === "denied") {
        openSettings(); // Guide user to enable it manually
      }
    }
  };

  const openAppSettings = () => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <View testID="profile-screeen-container-test-id" style={styles.container}>
        <View style={styles.headerContainer}>
          <Pressable
            testID="Profile-screen-btn-goBack-test-id"
            style={styles.btnback}
            onPress={() => {
              sellingType == "delivery" || Boolean(storeSelected)
                ? navigation.navigate("RootPizzaCycle", { screen: "Home" })
                : navigation.navigate("RootPizzaCycle", {
                    screen: "PizzaStore",
                  });
            }}
          >
            <IconBack name="chevron-left" size={24} />
          </Pressable>
          <View style={styles.textWrapper}>
            <AppText
              fontSize={18}
              style={{ lineHeight: 27, alignSelf: "center" }}
            >
              Paramètres
            </AppText>
          </View>
          <Pressable style={styles.emptyPressable}></Pressable>
        </View>
        <View style={styles.horizontaleLine} />
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Pressable
            disabled={!Boolean(state)}
            style={{
              height: WINDOW_HEIGHT * 0.075,
              width: "95%",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: !Boolean(state) ? 0.5 : 1,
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
            <View style={styles.btnOrdersWrapper}>
              <Pressable
                style={styles.btnOrders}
                onPress={() => navigation.navigate("Commandes")}
              >
                <AppText fontSize={16} fontWeight={400}>
                  Commandes
                </AppText>

                <View>
                  <IconRight name="chevron-right" size={24} />
                </View>
              </Pressable>
              <View style={styles.horizontaleInnerLine} />
            </View>
          ) : null}
          <Pressable style={styles.proposBtn} onPress={() => handlePressSite()}>
            <AppText fontSize={16} fontWeight={400} color="#000">
              À propos
            </AppText>

            <View>
              <IconRight name="chevron-right" size={24} color="#000" />
            </View>
          </Pressable>
          <View style={styles.horizontaleInnerLineDisabled} />

          {notificationStatus === "granted" ? (
            <Pressable style={styles.notifBtn} onPress={openAppSettings}>
              <AppText fontSize={16} fontWeight={400} color="#000">
                Désactiver les Notifications
              </AppText>

              <View>
                <IconRight name="chevron-right" size={24} color="#000" />
              </View>
            </Pressable>
          ) : (
            <Pressable
              style={styles.notifBtn}
              onPress={handleRequestPermission}
            >
              <AppText fontSize={16} fontWeight={400} color="#000">
                Activer les Notifications
              </AppText>

              <View>
                <IconRight name="chevron-right" size={24} color="#000" />
              </View>
            </Pressable>
          )}
          <View style={styles.horizontaleInnerLineDisabled} />
          <Pressable style={styles.proposBtn} onPress={() => handlePress()}>
            <AppText fontSize={16} fontWeight={400} color="#000">
              Politique et conditions d'utilisation
            </AppText>

            <View>
              <IconRight name="chevron-right" size={24} color="#000" />
            </View>
          </Pressable>
          <View style={styles.horizontaleInnerLineDisabled} />
          {Boolean(state) ? (
            <View style={styles.btnsAccount}>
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
                <AppText
                  fontSize={16}
                  fontWeight={400}
                  color={themeColors.primaryRedColor}
                >
                  Déconnecter
                </AppText>
              </Pressable>
              <Pressable
                style={{
                  height: WINDOW_HEIGHT * 0.075,
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                onPress={() => navigation.navigate("DeleteAccount")}
              >
                <AppText
                  fontSize={16}
                  fontWeight={400}
                  color={themeColors.primaryRedColor}
                >
                  Supprimer mon compte
                </AppText>
                <IconRight
                  name="chevron-right"
                  size={24}
                  color={themeColors.primaryRedColor}
                />
              </Pressable>
            </View>
          ) : (
            <Pressable
              style={{
                height: WINDOW_HEIGHT * 0.075,
                width: "95%",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onPress={() => {
                navigation.navigate("Login");
              }}
            >
              <AppText
                fontSize={16}
                fontWeight={400}
                color={themeColors.primaryRedColor}
              >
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
  headerContainer: {
    width: "100%",
    height: "10%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  btnback: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
  textWrapper: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
  emptyPressable: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
  horizontaleLine: {
    width: "100%",
    borderWidth: 0.2,
    borderColor: "#F3F3F3",
    marginBottom: 10,
  },
  btnOrdersWrapper: {
    height: WINDOW_HEIGHT * 0.075,
    width: "95%",
    justifyContent: "center",
    alignSelf: "center",
  },
  btnOrders: {
    height: WINDOW_HEIGHT * 0.075,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  horizontaleInnerLine: {
    height: 1,
    width: "100%",
    backgroundColor: "#100D10",
    opacity: 0.3,
  },
  proposBtn: {
    height: WINDOW_HEIGHT * 0.075,
    width: "95%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  notifBtn: {
    height: WINDOW_HEIGHT * 0.075,
    width: "95%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  horizontaleInnerLineDisabled: {
    height: 1,
    width: "95%",
    backgroundColor: "#100D10",
    opacity: 0.3,
  },
  btnsAccount: {
    width: "95%",
  },
});
