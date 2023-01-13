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
import ModalEditAddress from "../components/ModalEditAddress";
import ModalFavorite from "../components/ModalFavorite";
import { themeColors } from "../utils/Theme/Colors";
import ListMain from "../components/ListIngredients/ListMain";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "pizza thon",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "pizza salami",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "pizza margeritte",
  },
  {
    id: "58694a0f-3da1-471f-bd96-554545457",
    title: "pizza speciale",
  },
  {
    id: "5558694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
  {
    id: "5118694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
  {
    id: "5500694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
];
export const PizzaToppingScreen = () => {
  const [state, setState] = useState("Topping");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress , setModelHiddenAddress] = useState(false)
  const [modalFavoriteHidden , setModalFavoriteHidden] = useState(false)

  const [composition, setComposition] = useState([]);
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const navigation: any = React.useContext(NavigationContext);

  console.log("modelHien ===>", modalhidden);
  console.log("the state ===>", state);
  console.log(
    "the composition =============================================================================>",
    composition
  );

  const handlePizzaSize = (value: any) => {
    setPizzaPriceSize(value);
  };

  const renderItem = ({ item }: any) => {
    return (
      <View>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: any) => {
    return (
      <Pressable onPress={() => setModalHidden(true)}>
        <View
          style={{
            height: 140,
            width: 170,

            justifyContent: "center",
            borderRadius: 5,
            alignItems: "center",
            padding: 10,
            margin: 5,
            backgroundColor: themeColors.secondaryColor,
          }}
        >
          <DefaultPizza modalhidden={modalhidden} />
        </View>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "700",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          {item?.title}{" "}
        </Text>
      </Pressable>
    );
  };
  console.log("state ====>", state);

  console.log(clickedCheese);

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <TouchableOpacity>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead  setModelHiddenAddress={setModelHiddenAddress} modelHiddenAddress={modelHiddenAddress} />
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
                    onPress={() => navigation.navigate("PizzaSize")}
                  >
                    Size
                  </Text>
                  <Icon name="check" size={16} color={themeColors.checkColor} />
                </View>
                <Text
                  style={[
                    {
                      color: "black",
                      fontSize: 12,
                      lineHeight: 18,
                      fontWeight: "700",
                    },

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

            <>
              <PizzaComposition />
            </>

            <View style={styles.ingrediantSetting}>
              <View style={styles.ingrediants}>
                <View style={styles.ingredients}>
                  {ingrediantType == "fromage" && (
                    <ListCheese
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                      composition={composition}
                      setComposition={setComposition}
                    />
                  )}
                  {ingrediantType == "légumes" && (
                    <ListLegume
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                    />
                  )}
            
                   {ingrediantType == "viande" && (
                    <ListMain
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                    />
                  )}

                </View>
              </View>
              <View style={styles.selectIngredient}>
                <View style={styles.pressablesContainer}>
                  <Pressable
                    style={
                      ingrediantType == "légumes"
                        ? {
                            height: 40,
                            width: 100,
                            backgroundColor: themeColors.secondaryColor,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                            borderColor: "black",
                            borderWidth: 2,
                          }
                        : {
                            height: 40,
                            width: 100,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                          }
                    }
                    onPress={() => setIngrediantType("légumes")}
                  >
                    <Text style={styles.pressableText}>Légumes</Text>
                  </Pressable>
                  <Pressable
                    style={
                      ingrediantType == "viande"
                        ? {
                            height: 40,
                            width: 100,
                            backgroundColor: themeColors.secondaryColor,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                            borderColor: "black",
                            borderWidth: 2,
                          }
                        : {
                            height: 40,
                            width: 100,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                          }
                    }
                    onPress={() => setIngrediantType("viande")}
                  >
                    <Text style={styles.pressableText}>Viande</Text>
                  </Pressable>
                  <Pressable
                    style={
                      ingrediantType == "fromage"
                        ? {
                            height: 40,
                            width: 100,
                            backgroundColor: themeColors.secondaryColor,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                            borderColor: "black",
                            borderWidth: 2,
                          }
                        : {
                            height: 40,
                            width: 100,
                            alignSelf: "flex-start",
                            justifyContent: "center",
                            borderRadius: 6,
                          }
                    }
                    onPress={() => setIngrediantType("fromage")}
                  >
                    <Text style={styles.pressableText}>Fromage</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <NextButton
              navigation={navigation}
              state={state}
              setState={setState}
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
