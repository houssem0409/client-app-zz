import { View, StyleSheet, Pressable } from "react-native";

import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/AntDesign";
import { useEffect } from "react";
import { themeColors } from "../../utils/Theme/Colors";
import IconAnt from "react-native-vector-icons/AntDesign";

interface props {
    setShowModal: (args: boolean) => void;
}
const ModalNotificationHorsZone = ({ setShowModal }: props) => {
  return (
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
            height: 208,
            width: 339,
            backgroundColor: "white",
            marginBottom: "90%",
            borderRadius: 6,
            justifyContent: "space-evenly",
          }}
        >
          <View style={{ flex: 0.5 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconAnt name="warning" size={16} />
              Warning
            </AppText>
          </View>
          <View style={{ flex: 1, width: "60%", alignSelf: "center" }}>
            <AppText
              color="black"
              fontWeight={400}
              fontSize={16}
              style={{
                alignSelf: "center",
                justifyContent: "center",
                marginTop: 20,
                textAlign: "center",
              }}
            >
              votre position est hors la zone de livraison
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <Pressable
              style={{
                width: "25%",
                height: "50%",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => setShowModal(false)}
            >
              <AppText>D'accord</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "70%",
    backgroundColor: "#E1F2EE",
    height: 20,
    position: "absolute",
    zIndex: 2,
    justifyContent: "space-evenly",
    alignItems: "center",
    marginTop: "32%",
    alignSelf: "center",
    borderRadius: 20,
    paddingLeft: 5,
    flexDirection: "row",
  },
  text: {
    color: "black",
  },
});

export default ModalNotificationHorsZone;
