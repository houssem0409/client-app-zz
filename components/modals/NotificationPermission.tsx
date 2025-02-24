import { View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconSave from "react-native-vector-icons/Feather";

import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import AppButton from "../Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React from "react";

interface props {
  setModalSaveHidden?: (arg: boolean) => void;
  sellingType?: string;
  pizza?: Pizza;
  openAppSettings: any;
}

const NotificationPermission = ({
  openAppSettings,
  setModalPermission,
}: any) => {
  return (
    <View style={{ flex: 1, height: "30%" }}>
      <View
        testID="container-save-as-test-id"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <View style={styles.heighContainer}>
          <View style={styles.container}>
            <View style={styles.header}>
              <IconSave
                name="info"
                color={themeColors.btnGreen}
                size={32}
                style={{ alignSelf: "center" }}
              />
            </View>
            <View style={styles.body}>
              <AppText
                fontWeight={400}
                fontSize={14}
                style={{ textAlign: "center" }}
              >
                Veuillez activer les notifications pour recevoir des mises à
                jour en temps réel.
              </AppText>
            </View>

            <View style={styles.footer}>
              <AppButton
                onPress={() => setModalPermission(false)}
                title="Annuler"
                style={styles.btnCancelPressable}
                fontSize={16}
                fontWeigth={600}
                textColor={themeColors.TextColor}
              />
              <AppButton
                onPress={() => openAppSettings()}
                title="Autoriser"
                style={styles.btnSavePressable}
                fontSize={16}
                fontWeigth={600}
                textColor={themeColors.primaryGreen}
              />
            </View>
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
    width: "100%",
    backgroundColor: "#FDFDFD",
    marginBottom: "70%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,
    borderRadius: 9,
    borderStyle: "solid",
    alignItems: "center",

    marginVertical: 15,
    width: "40%",
    height: WINDOW_HEIGHT * 0.065,
  },
  btnCancelPressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
    bottom: 0,
    borderRadius: 9,
    borderColor: "#F0F0F0",
    borderStyle: "solid",
    alignItems: "center",
    marginVertical: 15,
    borderWidth: 2,
    width: "40%",
    height: WINDOW_HEIGHT * 0.065,
  },
  storeWrapper: {
    height: 100,
    width: "100%",
    flexDirection: "row",
  },
  BigCircle: {
    height: 48,
    width: 48,
    backgroundColor: "#F6E0E0",
    borderRadius: 28,
    zIndex: 1,
  },
  SmallCircle: {
    height: 29,
    width: 29,
    backgroundColor: "#F6E0E0",
    borderRadius: 18,
    marginLeft: 35,
    position: "absolute",
    marginTop: 30,
    zIndex: 2,
  },
  StoreContainer: {
    height: 45,
    width: 45,
    position: "absolute",
    marginLeft: 20,
    marginTop: 10,
    zIndex: 3,
  },
  checkbox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: themeColors.validPayement,
    marginRight: 20,
    marginLeft: 10,
    borderWidth: 2,
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    alignSelf: "center",
    width: "50%",
    justifyContent: "space-around",
    marginTop: 15,
  },
  body: {
    alignSelf: "center",
    width: "70%",
    marginTop: 15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    alignItems: "center",
    alignSelf: "center",
  },
});

export default NotificationPermission;
