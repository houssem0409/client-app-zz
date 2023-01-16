import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import MapView from "react-native-maps";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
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
const ModalStore = ({
  setModelHiddenAddress,
  modelHiddenAddress,
  state,
  setState,
  setPrepare,
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  return (
    <View style={[styles.container]}>
              <Pressable style={{height : 0 , width : "30%" , alignSelf : "center" , borderWidth : 1 , borderColor : "black"  }}></Pressable>

      <View style={{ alignSelf: "flex-end" }}>
        <Pressable onPress={() => setModelHiddenAddress(false)}>
          <Text>Fermer</Text>
        </Pressable>
        
      </View>
      <View style={styles.modalWrapper}>
       

        <View>
          <UselessTextInput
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
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "66%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "100%",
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
export default ModalStore;
