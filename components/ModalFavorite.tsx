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
import DefaultPizza from "./DefaultPizza";
import MapView from "react-native-maps";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { themeColors } from "../utils/Theme/Colors";

const UselessTextInput = (props: any) => {
  return (
    <TextInput
      {...props} // Inherit any props passed to it; e.g., multiline, numberOfLines below
      editable
      maxLength={40}
    />
  );
};
const ModalFavorite = ({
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
        <Pressable style={styles.favoritePizzaWrapper}>
          <View style={styles.PizzaTitle}>
            <Icon name="star" size={18} />
            <Text style={styles.textPizzaTitle}>myPizza1</Text>
          </View>
          <View style={styles.PizzaDetailsView}>
            <View>
              <Text style={styles.pizzaQuantity}>1 X Pizza 28 cm</Text>
              <Text>Thon , Pepperoni , Scalope</Text>
            </View>
            <Text style={styles.pizzaPrice}>16.200</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "40%",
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
  favoritePizzaWrapper: {
    height: 104,
    width: "90%",
    alignSelf: "center",
    backgroundColor: themeColors.secondaryColor,
    justifyContent: "space-evenly",
    borderRadius: 9,
    borderColor: themeColors.primaryColor,
    borderWidth: 2,
  },
  PizzaTitle: {
    display: "flex",
    flexDirection: "row",
    width: "32%",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 8,
  },
  textPizzaTitle: { fontSize: 18, fontWeight: "500" },
  PizzaDetailsView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
  },
  pizzaQuantity: { fontWeight: "700", fontSize: 18 },
  pizzaPrice: { fontWeight: "700", fontSize: 18 },
});
export default ModalFavorite;
