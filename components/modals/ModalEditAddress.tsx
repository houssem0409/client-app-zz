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
import { Icon } from "react-native-vector-icons/Icon";
import PlusIcon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import AppTextInput from "../Buttons/AppTextInput";
import AppButton from "../Buttons/AppButton";
import { ScrollView } from "react-native-gesture-handler";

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
  const data = [
    { address: "heheeudxcuz", selected: true },
    { address: "dsducdc", selected: false },
    { address: "sdgcuscf", selected: false },

  ];
  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View style={{ alignSelf: "flex-end", height: "5%" }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={{ flexDirection: "row" }}>
          <AppText style={{ width: "70%" }}>Address</AppText>
          <Pressable
            style={{
              flexDirection: "row",
              width: "30%",
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <PlusIcon name="plus" size={18} />
            <AppText>Add address</AppText>
          </Pressable>
        </View>
        <View style={{height : "60%"}}>
          <ScrollView>

          {data.map((add, index) =>
            add.selected ? (
              <View>
                <AppText
                  fontSize={14}
                  fontWeight={700}
                  color={themeColors.grayBorderInput}
                >
                  Selcted address
                </AppText>
                <Pressable
                  style={{
                    backgroundColor: themeColors.greenBgAddressSelected,
                    borderColor: "#159B7B",
                    borderWidth: 3,
                    height: 65,
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: 5,
                    borderRadius: 6,
                  }}
                  key={index}
                >
                  <Text>{add.address}</Text>
                </Pressable>
              </View>
            ) : (
              <View>
                <AppText
                  fontSize={14}
                  fontWeight={700}
                  color={themeColors.grayBorderInput}
                >
                  other address
                </AppText>
                <Pressable
                  style={{
                    backgroundColor: themeColors.whiteColor,
                    borderColor: themeColors.grayBorderInput,
                    borderWidth: 3,
                    height: 65,
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: 5,
                    borderRadius: 6,
                  }}
                  key={index}
                >
                  <Text>{add.address}</Text>
                </Pressable>
              </View>
            )
          )}
          </ScrollView>
        </View>
        <Pressable style={styles.btnSavePressable}>
              <Text style={styles.btnSaveText}>Save</Text>
            </Pressable>
      </View>
      {/* <View style={[styles.container]}>
        <View style={{ alignSelf: "flex-end" }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={styles.modalWrapper}>
          <Text style={styles.addressText}>Address </Text>
          <AppTextInput
            textAlignVertical="center"
            inputStyle={styles.input}
            placeholder="N452 Rue Cote d'Azure Sahloul"
          />
          <View style={styles.mapWrapper}>
            <MapView  style={styles.map} />

            <Pressable style={styles.btnSavePressable}>
              <Text style={styles.btnSaveText}>Save</Text>
            </Pressable>
          </View>
        </View>
      </View> */}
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
    height: "90%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  modalWrapper: { height: "50%", width: "100%" },
  addressText: {
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 18,
    marginBottom: 5,
  },
  btnSavePressable: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom : 0,

    borderRadius: 6,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
  },
  btnSaveText: {
    fontSize: 20,
    fontWeight: "700",
    color: themeColors.whiteColor,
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
});
export default ModalEditAddress;
