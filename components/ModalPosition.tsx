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
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/FontAwesome5";
import DefaultPizza from "./DefaultPizza";
import MapView from "react-native-maps";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const UselessTextInput = (props: any) => {
  return (
    <TextInput
      {...props} // Inherit any props passed to it; e.g., multiline, numberOfLines below
      editable
      maxLength={40}
    />
  );
};
const ModalPosition = ({
  setModelHiddenAddress,
  modelHiddenAddress,
  state,
  setState,
  setPrepare,
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  return (
    <View style={[styles.container]}>
      <View style={{ alignSelf: "flex-end" }}>
        <Pressable onPress={() => setModelHiddenAddress(false)}>
          <Text>Fermer</Text>
        </Pressable>
      </View>
      <View>
        <Text style={{ marginLeft: 10, marginBottom: 10 }}>Position</Text>
        <View style={styles.mapWrapper}>
          <MapView style={styles.map} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "60%",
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
    height: "100%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
});
export default ModalPosition;
