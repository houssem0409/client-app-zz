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

interface props {
  setModalSaveHidden: (arg: boolean) => void;
  sellingType: string;
  pizza : Pizza
}


const SaveAsFavoriteCard = ({
  setModalSaveHidden,
  sellingType,
  pizza,
}: any) => {
  const store = useStore() as Store;
  const [InputState, setInputState] = useState<string>("");
  const [inputError, setInputError] = useState<boolean>(false);
  const [compositionSaved, setCompositionSaved] = useState(false);

  const doSaveAsFavorite = () => {

    if (InputState == "") {
      setInputError(true);
      return;
    }
    try {

      const objCopy = { ...pizza[0] };
      objCopy.description = InputState;
     
      store.dispatch({
        type: "favoriteSlice/add",
        payload: { pizza: objCopy },
      });
      setCompositionSaved(true);
      setTimeout(() => {
        setCompositionSaved(false);
        setModalSaveHidden(false);
      }, 3000);
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const showError = () => {
    return (
      <View style={{ height: 20, width: "60%", marginLeft: 25 }}>
        <Text style={{ color: "red" }}>this field is required !</Text>
      </View>
    );
  };
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      {compositionSaved ? (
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
              backgroundColor: "#FFFFFF",
              marginBottom: "70%",
              borderRadius: 6,
              justifyContent: "space-evenly",
            }}
          >
            <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
            <AppText
              fontSize={14}
              fontWeight={700}
              style={{ alignSelf: "center" }}
            >
              Composition sauvegarder{" "}
            </AppText>
          </View>
        </View>
      ) : (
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
              backgroundColor: "#FFFFFF",
              marginBottom: "70%",
              borderRadius: 6,
              justifyContent: "space-evenly",
            }}
          >
            <Pressable
              testID="btn-close-modal-test-id"
              hitSlop={20}
              style={{
                alignSelf: "flex-end",
                height: 15,
                width: 15,
                marginRight: 5,
                justifyContent: "flex-start",
              }}
              onPress={() => setModalSaveHidden(false)}
            >
              <IconAnt name="close" size={18} />
            </Pressable>

            <Text
              style={{
                alignSelf: "center",
                fontSize: 16,
                fontWeight: "400",
              }}
            >
              SauveGarder
            </Text>
            <TextInput
              placeholder="my Pizza1"
              textAlign="left"
              style={{
                padding: 10,
                height: 48,
                width: 294,
                borderRadius: 6,
                borderWidth: 2,
                borderStyle: "solid",
                borderColor: "#707070",
                alignSelf: "center",
              }}
              value={InputState}
              onChangeText={(text: any) => setInputState(text)}
            />
            {inputError ? showError() : <></>}
            <Pressable
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.yellowGold }
                  : { backgroundColor: themeColors.yellowGold },
                {
                  width: 295,
                  height: 48,
                  borderRadius: 6,
                  alignSelf: "center",
                  justifyContent: "center",
                },
              ]}
              onPress={() => doSaveAsFavorite()}
            >
              <Text
                style={{
                  alignSelf: "center",
                  fontSize: 20,
                  fontWeight: "700",
                  lineHeight: 24,
                }}
              >
                Confirmer
              </Text>
            </Pressable>
          </View>
        </View>
      )}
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

export default SaveAsFavoriteCard;
