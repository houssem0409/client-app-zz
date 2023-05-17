import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconAnt from "react-native-vector-icons/AntDesign";
import { useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { Props } from "react-native-confirmation-code-field/esm/CodeField";

interface props {
  setModalSwitch: (arg: boolean) => void;
}

const ModalResetIngrediants = ({ setModalSwitch }: props) => {
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;
  const resetStore = () => {
    try {
      store.dispatch({
        type: "basketSlice/reset",
        payload: { selectedPiza: {} },
      });
    } catch (error) {
      console.log("error redux store", error);
    }finally{
      setModalSwitch(false)
    }
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    resetStore();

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
            height: 200,
            width: 350,
            backgroundColor: "white",
            marginBottom: "70%",
            borderRadius: 16,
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
                lineHeight : 18
              }}
            >
              <IconAnt name="warning" size={16} /> {"  "}
              Reset topping!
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
              fontSize={14}
              fontWeight={400}
            >
              Vous allez réinitialiser la garniture. vous voulez continuer?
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
                width: "40%",
                height: "60%",
                backgroundColor: "#F0F0F0",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doDisAgree()}
            >
              <AppText>Annuler</AppText>
            </Pressable>
            <Pressable
              style={{
                width: "40%",
                height: "60%",
                backgroundColor: themeColors.yellowGold,
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
              }}
              onPress={() => doAggree()}
            >
              <AppText>Confirmer</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ModalResetIngrediants;
