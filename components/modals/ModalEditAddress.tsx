import React from "react";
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
import { themeColors } from "../../utils/Theme/Colors";

const UselessTextInput = (props: any) => {
  return (
    <TextInput
      {...props} // Inherit any props passed to it; e.g., multiline, numberOfLines below
      editable
      maxLength={40}
    />
  );
};
const ModalEditAddress = ({
  setModelHiddenAddress,
  modelHiddenAddress,
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  return (
    
      <View
        testID="ModalbackgroundTouch"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <View style={[styles.container]}>
          <View style={{ alignSelf: "flex-end" }}>
            <Pressable onPress={() => setModelHiddenAddress(false)}>
              <Text>Fermer</Text>
            </Pressable>
          </View>
          <View style={styles.modalWrapper}>
            <Text style={styles.addressText}>Address </Text>
            <View style={styles.mapWrapper}>
              <MapView style={styles.map} />
            </View>

            <View>
              <UselessTextInput
                placeholder="Useless Multiline Placeholder"
                multiline
                numberOfLines={4}
                onChangeText={(text: React.SetStateAction<string>) =>
                  onChangeText(text)
                }
                textAlignVertical="top"
                value={value}
                style={{
                  padding: 10,
                  height: "60%",
                  width: "90%",
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: "bleck",
                  alignSelf: "center",
                  marginTop: 10,
                }}
              />
              <Pressable style={styles.btnSavePressable}>
                <Text style={styles.btnSaveText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "30%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "90%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
    padding: 10,
  },
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "60%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  modalWrapper: { height: "50%", width: "100%" },
  addressText: { fontSize: 18, fontWeight: "700", marginLeft: 10 },
  btnSavePressable: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.primaryColor,
    borderRadius: 6,
    borderColor: " #2D2D2D",
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
  },
  btnSaveText: { fontSize: 20, fontWeight: "700" },
});
export default ModalEditAddress;
