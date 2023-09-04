import { Pressable, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import { useStore } from "react-redux";

import { Store } from "redux";

import AppText from "../Buttons/AppText";
import React from "react";

interface props {
  setModalSwitch: (arg: boolean) => void;
  prod: any;
  isExtra: boolean;
}

const ModalDeleteItem = ({ setModalSwitch, prod, isExtra }: props) => {
  const store = useStore() as Store;
  const deleteOneItemAction = async (productToFind) => {
    try {
      store.dispatch({
        type: "orderSlice/deleteOneProduct",
        payload: { productToFind },
      });
      setModalSwitch(false);
    } catch (error) {
      console.log("errorrrr ---------------", error);
    } finally {
      console.log("finaly");
    }
  };
  const deleteOneItemExtraAction = async (extraToFind) => {
    try {
      store.dispatch({
        type: "orderSlice/deleteOneExtra",
        payload: { extraToFind },
      });
      setModalSwitch(false);
    } catch (error) {
      console.log("errorrrr ---------------", error);
    } finally {
      console.log("finaly");
    }
  };
  const doDisAgree = () => {
    setModalSwitch(false);
  };

  const doAggree = () => {
    if (isExtra) {
      deleteOneItemExtraAction(prod);
    } else {
      deleteOneItemAction(prod);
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
            backgroundColor: "white",
            marginBottom: "70%",
            borderRadius: 16,
            justifyContent: "space-evenly",
            width: "90%",
            height: "25%",
          }}
        >
          <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
            <AppText
              color="black"
              style={{
                alignSelf: "center",
                justifyContent: "center",
                marginTop: 20,
                textAlign: "center",
              }}
              fontSize={16}
              fontWeight={600}
            >
              Vous êtes sure de vouloir supprimer cet article ?
            </AppText>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginVertical: 10,
            }}
          >
            <Pressable
              style={{
                width: "40%",
                backgroundColor: "#F0F0F0",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 6,
                paddingVertical: 15,
              }}
              onPress={() => doDisAgree()}
            >
              <AppText>Annuler</AppText>
            </Pressable>
            <Pressable
              style={{
                width: "40%",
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

export default ModalDeleteItem;
