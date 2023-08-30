import { View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconSave from "react-native-vector-icons/Feather";

import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import AppButton from "../Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

interface props {
  setModalSaveHidden?: (arg: boolean) => void;
  sellingType?: string;
  pizza?: Pizza;
  openAppSettings: any;
}

const NotificationPermission = ({ openAppSettings }: props) => {
  return (
    <View style={{ flex: 1, height: "30%" }}>
      <View
        testID="container-save-as-test-id"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <View
          style={{
            height: "70%",
            width: "90%",

            justifyContent: "center",
            alignItems: "center",
            marginTop: "50%",
            alignSelf: "center",
            marginBottom: "20%",
          }}
        >
          <View
            style={{
              width: "100%",
              backgroundColor: "#FDFDFD",
              marginBottom: "70%",
              borderRadius: 16,
              justifyContent: "space-evenly",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignSelf: "center",
                width: "50%",
                justifyContent: "space-around",
                marginTop: 15,
              }}
            >
              <IconSave
                name="info"
                color="#159B7B"
                size={32}
                style={{ alignSelf: "center" }}
              />
            
            </View>
            <View style={{ alignSelf: "center", width: "70%", marginTop: 15 }}>
              <AppText
                fontWeight={400}
                fontSize={14}
                style={{ textAlign: "center" }}
              >
                 pour utiliser PIZZAïE veuillez autoriser les notifications
              </AppText>
            </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                width: "90%",
                alignItems: "center",
                alignSelf: "center",
              }}
            >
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
  container: {
    marginTop: 620,
    width: "95%",
    justifyContent: "flex-start",
    alignSelf: "center",
    // height: 450,
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    borderStyle: "solid",
    padding: 10,
    backgroundColor: "white",
    borderColor: "black",
    borderWidth: 2,
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: "#159B7B",
    bottom: 0,
    borderRadius: 9,
    borderStyle: "solid",
    alignItems: "center",

    marginVertical: 15,
    width: "48%",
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
    width: "48%",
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
    backgroundColor: " #1CC87E",
    marginRight: 20,
    marginLeft: 10,
    borderWidth: 2,
    alignSelf: "center",
  },
});

export default NotificationPermission;
