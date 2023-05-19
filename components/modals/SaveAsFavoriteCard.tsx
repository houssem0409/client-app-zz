import {
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconSave from "react-native-vector-icons/Ionicons";

import { useStore } from "react-redux";

import { Store } from "redux";
import { useState } from "react";
import Checkbox from "expo-checkbox";
import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import AppButton from "../Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { object } from "yup";

interface props {
  setModalSaveHidden: (arg: boolean) => void;
  sellingType: string;
  pizza: Pizza;
}

const SaveAsFavoriteCard = ({
  setModalSaveHidden,
  sellingType,
  pizza,
}: props) => {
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
      const objectCopy2 = {...objCopy}
      objectCopy2.quantity = 1

      store.dispatch({
        type: "favoriteSlice/add",
        payload: { pizza: objectCopy2 },
      });
      setCompositionSaved(true);
      setTimeout(() => {
        setCompositionSaved(false);
        setModalSaveHidden(false);
      }, 1000);
    } catch (error) {
      console.log("errorrrr --------------", error);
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
    <KeyboardAvoidingView behavior="height" style={{ flex: 1 , minHeight : "30%" }}>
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
                height: "30%",
                width: 339,
                backgroundColor: "#FFFFFF",
                marginBottom: "70%",
                borderRadius: 16,
                justifyContent: "space-evenly",
              }}
            >
              <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
              <AppText
                fontSize={14}
                fontWeight={600}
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
                // height: 248,
                width: "100%",
                backgroundColor: "#FDFDFD",
                marginBottom: "70%",
                borderRadius: 16,
                justifyContent: "space-evenly",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignSelf: "center",
                  width: "50%",
                  justifyContent: "space-around",
                  marginTop : 15
                }}
              >
               
                <IconSave
                  name="ios-save"
                  size={18}
                  style={{ alignSelf: "center" }}
                />
                <AppText
                  fontSize={18}
                  fontWeight={600}
                  style={{
                    alignSelf: "center",
                    fontSize: 16,
                    fontWeight: "400",
                    width: "70%",
                  }}
                >
                  Sauvegarder
                </AppText>
              </View>
              <View style={{ alignSelf: "center", width: "90%" , marginTop : 15 }}>
                <AppText
                  fontWeight={400}
                  fontSize={14}
                  style={{ textAlign: "center" }}
                >
                  Enregisterz cette pizza pour vos favoris
                </AppText>
              </View>

              <TextInput
                placeholder="Nom de la pizza"
                textAlign="left"
                placeholderTextColor="#818181"
                style={{
                  padding: 10,
                  height: 48,
                  width: "90%",
                  borderRadius: 9,
                  borderWidth: 1,
                  borderStyle: "solid",
                  borderColor: "#F5F5F5",
                  alignSelf: "center",
                  backgroundColor: "#FDFDFD",
                  marginTop : 15
                }}
                value={InputState}
                onChangeText={(text: any) => setInputState(text)}
              />
              {inputError ? showError() : <></>}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "90%",
                  alignItems: "center",
                  alignSelf: "center",
                }}
              >
                <AppButton
                  onPress={() => setModalSaveHidden(false)}
                  title="Annuler"
                  style={styles.btnCancelPressable}
                  fontSize={16}
                  fontWeigth={600}
                  textColor={themeColors.TextColor}
                />
                <AppButton
                  onPress={() => doSaveAsFavorite()}
                  title="Sauvegarder"
                  style={styles.btnSavePressable}
                  fontSize={16}
                  fontWeigth={600}
                  textColor={themeColors.TextColor}
                />
              </View>
            </View>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 620,
    width: "95%",
    justifyContent: "flex-start",
    alignSelf: "center",
    // height: 450,
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    borderStyle: "solid",
    padding: 10,
    backgroundColor: "white",
    borderColor: "black",
    borderWidth: 2,
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.yellowGold,
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.yellowGold,
    borderStyle: "solid",
    alignItems: "center",
    marginVertical: 15,
    borderWidth: 2,
    width: "48%",
    height: WINDOW_HEIGHT * 0.065,
  },
  btnCancelPressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
    bottom: 0,
    borderRadius: 9,
    borderColor: "#F0F0F0",
    borderStyle: "solid",
    alignItems: "center",
    marginVertical: 15,
    borderWidth: 2,
    width: "48%",
    height: WINDOW_HEIGHT * 0.065,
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
