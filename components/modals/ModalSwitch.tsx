import {
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
} from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { useState } from "react";
import Checkbox from "expo-checkbox";
import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import React from "react";
import { NavigationContext } from "@react-navigation/native";

interface props {
  setModalSaveHidden: (arg: boolean) => void;
  sellingType: string;
  pizza: Pizza;
}

const ModalSwitch = ({ setModalSwitch }: any) => {
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;

  const doDisAgree = () => {
    setToggleValue(toggleValue);
    setModalSwitch(false);
  };

  const doAggree = () => {
    setToggleValue((current) => !toggleValue);
    if (!toggleValue) {
      try {
        store.dispatch({
          type: "orderSlice/delete",
          payload: { selectedPiza: {} },
        });
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      } finally {
        setModalSwitch(false);

        navigation.navigate("PizzaStore");
        setSellingType("pickup");
      }
    } else {
      try {
        store.dispatch({
          type: "orderSlice/delete",
          payload: { selectedPiza: {} },
        });
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      } finally {
        setModalSwitch(false);

        navigation.navigate("Home");
        setSellingType("delivery");
      }
    }
  };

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
            height: 248,
            width: 339,
            backgroundColor: "white",
            marginBottom: "70%",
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
          <View style={{ flex: 1, width: "80%", alignSelf: "center" }}>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                marginTop: 20,
                textAlign: "center",
              }}
            >
              Are you sure to switch to{" "}
              {sellingType == "delivery" ? "pickup" : "delivery"} ! you will
              lose your order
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
                backgroundColor: "#F0F0F0",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doDisAgree()}
            >
              <AppText>No</AppText>
            </Pressable>
            <Pressable
              style={{
                width: "25%",
                height: "50%",
                backgroundColor: themeColors.yellowGold,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doAggree()}
            >
              <AppText>Yes</AppText>
            </Pressable>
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
    height: 450,
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    borderStyle: "solid",
    padding: 10,
    backgroundColor: "white",
    borderColor: "black",
    borderWidth: 2,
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

export default ModalSwitch;
