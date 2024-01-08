import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import React from "react";
import { themeColors } from "../../utils/Theme/Colors";
import IconAnt from "react-native-vector-icons/AntDesign";
import AppButton from "../Buttons/AppButton";

interface props {
  setShowModal: (args: boolean) => void;
  title: string;
  message: string;
}
const ModalHorsZone = ({ setShowModal, title, message }: props) => {
  const closeModal = () => {
    setShowModal(false);
  };
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={styles.heightContainer}>
        <View style={styles.container}>
          <View style={{ flex: 1 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconAnt name="warning" size={16} style={{ marginRight: 5 }} />
              {"  "}
              {title}!!
            </AppText>
          </View>
          <View style={styles.body}>
            <AppText
              color="black"
              fontWeight={400}
              fontSize={14}
              style={{
                alignSelf: "center",
                justifyContent: "center",

                textAlign: "center",
              }}
            >
              {message}
            </AppText>
          </View>
          <View style={styles.footer}>
            <AppButton
              onPress={() => closeModal()}
              title="Réessayer"
              style={styles.btnSavePressable}
              fontSize={16}
              fontWeigth={700}
              textColor={themeColors.TextColor}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  heightContainer: {
    height: "70%",
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "50%",
    alignSelf: "center",
    marginBottom: "20%",
  },
  container: {
    height: 182,
    width: 376,
    backgroundColor: "white",
    marginBottom: "90%",
    borderRadius: 16,
    justifyContent: "space-evenly",
  },
  text: {
    color: "black",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.yellowGold,
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.yellowGold,
    borderStyle: "solid",
    alignItems: "center",
    borderWidth: 2,
    width: "85%",
    height: "80%",
  },
  body: {
    flex: 1,
    width: "90%",
    alignSelf: "center",
    marginTop: 10,
  },
  footer: {
    flex: 1,
    justifyContent: "flex-start",
    marginTop: 10,
    marginBottom: 5,
  },
});

export default ModalHorsZone;
