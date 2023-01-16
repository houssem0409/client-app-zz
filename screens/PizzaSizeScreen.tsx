import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
  Button,
  Image,
  Pressable,
  FlatList,
  ScrollView,
  SafeAreaView,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";

import ConfirmCode from "../components/ConfirmCode";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import CheeseCard from "../components/ingredients/CheeseCard";
import LegumeCard from "../components/ingredients/LegumeCard";
import MainIngredientCard from "../components/ingredients/MainIngredientCard";
import ListCheese from "../components/ListIngredients/ListCheese";
import TabNavigation from "../navigation/TabNavigation";
import { Dimensions } from "react-native";
import ListLegume from "../components/ListIngredients/ListLegume";
import PizzaComposition from "../components/PizzaComposition";
import IngrediantsComposition from "../components/ListIngredients/IngrediantsComposition";
import NextButton from "../components/Buttons/NextButton";
import DefaultPizza from "../components/DefaultPizza";
import DefaultPizzaCommande from "../components/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import Facture from "../components/Facture";
import ModalEditAddress from "../components/ModalEditAddress";
import ModalFavorite from "../components/ModalFavorite";
// import SVGImg from "./../assets/pizza.svg";
import { themeColors } from "../utils/Theme/Colors";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export const PizzaSizeScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress , setModelHiddenAddress] = useState(false)
  const [composition, setComposition] = useState([]);
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modalFavoriteHidden , setModalFavoriteHidden] = useState(false)


  const handlePizzaSize = (value: any) => {
    setPizzaPriceSize(value);
  };


 

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <TouchableOpacity>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead setModelHiddenAddress={setModelHiddenAddress} modelHiddenAddress={modelHiddenAddress}  />
          </View>
          <>
            <View style={styles.sizetoppingview}>
              <View style={{ height: "100%", width: "25%" }}></View>
              <View
                style={[
                  { width: "75%", justifyContent: "space-evenly" },
                  styles.sizetopping,
                ]}
              >
                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text
                    style={styles.sizeText}
                    onPress={() => setState("size")}
                  >
                    Size
                  </Text>
                  {state !== "size" && (
                    <Icon name="check" size={16} color={themeColors.checkColor} />
                  )}
                </View>
                <Text
                  style={[
                    state == "Topping"
                      ? {
                          color: "black",
                          fontSize: 12,
                          lineHeight: 18,
                          fontWeight: "700",
                        }
                      : { color: "#C1C1C1", fontWeight: "400" },
                    styles.toppingText,
                  ]}
                >
                  Topping
                </Text>
                <Pressable style={styles.iconWrapper} onPress={() => setModalFavoriteHidden(true)}>
                  <Icon name="star" size={30} color="white" />
                </Pressable>
              </View>
            </View>
            <View style={styles.viewImage}>
              <Image
                style={
                  pizzaPriceSize.size == 20
                    ? { height: "74%", width: "70%" }
                    : pizzaPriceSize.size == 30
                    ? { height: "83%", width: "80%" }
                    : pizzaPriceSize.size == 42 && {
                        height: "98%",
                        width: "95%",
                      }
                }
                source={require("./../assets/pizza-model.png")}
              />
            </View>

            <View style={styles.sizebtnView}>
              <View style={styles.sizesView}>
                <Pressable
                  style={[
                    pizzaPriceSize.size == 20
                      ? { backgroundColor: themeColors.primaryColor, borderWidth: 1 }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btn20,
                  ]}
                  onPress={() => handlePizzaSize({ size: 20, price: 4 })}
                >
                  <Text style={styles.textSize}>20 cm</Text>
                  <Text style={styles.textcm}>4 DT</Text>
                </Pressable>
                <Pressable
                  style={[
                    pizzaPriceSize.size == 30
                      ? { backgroundColor: themeColors.primaryColor, borderWidth: 1 }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btn20,
                  ]}
                  onPress={(e) => handlePizzaSize({ size: 30, price: 6 })}
                >
                  <Text style={styles.textSize}>30 cm</Text>
                  <Text style={styles.textcm}>6 DT</Text>
                </Pressable>
                <Pressable
                  style={[
                    pizzaPriceSize.size == 42
                      ? { backgroundColor: themeColors.primaryColor, borderWidth: 1 }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btn20,
                  ]}
                  onPress={(e) => handlePizzaSize({ size: 42, price: 8 })}
                >
                  <Text style={styles.textSize}>42 cm</Text>
                  <Text style={styles.textcm}>8 DT</Text>
                </Pressable>
              </View>
            </View>

            <NextButton
              navigation={navigation}
              state={state}
              setState={setState}
              onPress={() => navigation.navigate("PizzaTopping")}
            />
          </>
        </TouchableOpacity>
      </View>
      <View>
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
             <ModalEditAddress
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
             
            />
           
          </TouchableOpacity>
        </Modal>
      </View>
      <View>
        <Modal
          visible={modalFavoriteHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
             <ModalFavorite
              setModelHiddenAddress={setModalFavoriteHidden}
              modelHiddenAddress={modalFavoriteHidden}
             
            />
           
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  modelPizza: {
    height: "100%",
    width: "100%",
  },
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "100%",
  },
  viewImage: {
    height: "35%",
    width: windowHeight * 0.35,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  sizetopping: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
  },
  iconWrapper: {
    height: 50,
    width: 50,
    backgroundColor: themeColors.primaryColor,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
  },
  sizebtnView: {
    height: "20%",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sizesView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: "80%",
    width: "100%",
  },
  btn20: {
    height: 80,
    width: 78,
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 6,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  btn30: {
    height: 80,
    width: 78,
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 6,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  btn40: {
    height: 80,
    width: 78,
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 6,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
  textSize: {
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 23,
  },
  textcm: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 17,
  },
  textnextbtn: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
  },
  sizeText: {
    color: "black",
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "700",
  },
  toppingText: {
    fontSize: 12,
    lineHeight: 18,
  },
  selectIngredient: {
    display: "flex",
    flexDirection: "row",
    height: 100,
    width: "100%",
    justifyContent: "center",
    alignContent: "center",
  },
  ingredients: {
    height: "90%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
  },
  ingrediantSetting: {
    height: "35%",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  ingrediants: {
    justifyContent: "space-evenly",
    alignItems: "center",
    height: "80%",
    width: "100%",
  },
  viewImageTopping: {
    height: "25%",
    width: windowHeight * 0.4,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  ingrediantPressable: {
    height: 40,
    width: 100,
    backgroundColor: themeColors.secondaryColor,
    alignSelf: "flex-start",
    justifyContent: "center",
    borderRadius: 6,
  },
  pressablesContainer: {
    display: "flex",
    flexDirection: "row",
    height: 100,
    width: "90%",
    justifyContent: "space-around",
    alignItems: "center",
    alignContent: "center",
  },
  pressableText: {
    alignSelf: "center",
    justifyContent: "center",
  },
  editsavebtn: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: "10%",
    width: "100%",
    marginTop: 40,
  },
  btnEdit: {
    height: 33,
    width: 106,
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.secondaryColor,
    borderStyle: "solid",
    justifyContent: "center",
  },
  btnsauvgarder: {
    height: 33,
    width: 215,
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.secondaryColor,
    borderStyle: "solid",
    justifyContent: "center",
  },
  textEdit: {
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
  },
  textSauvgarder: {
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
  },
  addToBasket: {
    height: "15%",
    width: "100%",
    justifyContent: "flex-end",
  },
  basketWrapper: {
    height: "60%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
  },
  number: {
    height: 50,
    width: 80,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  addToBasketBtn: {
    height: 50,
    width: 263,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    justifyContent: "center",
  },
  plusBtn: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 11,
  },
  moinsBtn: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 11,
  },
  moinsText: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
    alignSelf: "center",
  },
  plusText: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
    alignSelf: "center",
  },
  textNumber: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
    alignSelf: "center",
  },
  addToBasketText: {
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
    alignSelf: "center",
  },
  defaultPizza: {
    height: 200,
    width: 200,
    backgroundColor: "red",
    justifyContent: "center",
  },
  startBtn: {
    height: 40,
    width: "70%",
    justifyContent: "center",
    backgroundColor: themeColors.primaryColor,
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
  },
});
