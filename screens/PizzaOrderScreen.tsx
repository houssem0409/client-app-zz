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
import { themeColors } from "../utils/Theme/Colors";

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
export const PizzaOrderScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [composition, setComposition] = useState([]);
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modelHiddenAddress , setModelHiddenAddress] = useState(false)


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
            <HomeHead setModelHiddenAddress={setModelHiddenAddress} modelHiddenAddress={modelHiddenAddress}  />
          </View>
          <>
            <View style={styles.sizetoppingview}>
              <View
                style={[
                  { width: "100%", justifyContent: "center" },
                  styles.sizetopping,
                ]}
              >
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "20%",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={styles.sizeText}
                    onPress={() => setState("size")}
                  >
                    Size
                  </Text>

                  <Icon name="check" size={16} color={themeColors.checkColor} />
                </View>
                <Pressable
                  onPress={() => navigation.navigate("PizzaTopping")}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "20%",
                    justifyContent: "center",
                  }}
                >
                  <Text style={styles.sizeText}>Topping</Text>
                  <Icon name="check" size={16} color={themeColors.checkColor} />
                </Pressable>
              </View>
            </View>

            <>
              <IngrediantsComposition />
              <PizzaComposition />
            </>

            <>
              <View style={styles.editsavebtn}>
                <Pressable
                  style={styles.btnEdit}
                  onPress={() => navigation.navigate("PizzaTopping")}
                >
                  <Text style={styles.textEdit}>Modifier</Text>
                </Pressable>
                <Pressable
                  style={styles.btnsauvgarder}
                  onPress={() => setModalSaveHidden(true)}
                >
                  <Text style={styles.textSauvgarder}>
                    Sauvgarder la composition
                  </Text>
                </Pressable>
              </View>
              <View style={styles.addToBasket}>
                <View style={styles.basketWrapper}>
                  <View style={styles.number}>
                    <Pressable style={styles.plusBtn}>
                      <Text style={styles.moinsText}>-</Text>
                    </Pressable>
                    <Text style={styles.textNumber}>1</Text>
                    <Pressable style={styles.moinsBtn}>
                      <Text style={styles.plusText}>+</Text>
                    </Pressable>
                  </View>
                  <Pressable style={styles.addToBasketBtn} onPress={() => navigation.navigate('PizzaStore')}>
                    <Text style={styles.addToBasketText}>
                      Ajouter à mon panier
                    </Text>
                  </Pressable>
                </View>
              </View>
            </>
          </>
        </TouchableOpacity>
      </View>

      <View>
        <Modal
          visible={modalsavehidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            onPress={() => setModalHidden(true)}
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
                  backgroundColor: "#FFFFFF",
                  marginBottom: "70%",
                  borderRadius: 6,
                  justifyContent: "space-evenly",
                }}
              >
                <Pressable
                  style={{
                    alignSelf: "flex-end",
                    height: 15,
                    width: 15,
                    justifyContent: "flex-start",
                  }}
                  onPress={() => setModalSaveHidden(false)}
                >
                  <IconAnt name="close" />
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
                  placeholder=""
                  style={{
                    height: 48,
                    width: 294,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "#707070",
                    alignSelf: "center",
                  }}
                />
                <Pressable
                  style={{
                    width: 295,
                    height: 48,
                    backgroundColor: themeColors.primaryColor,
                    borderRadius: 6,
                    alignSelf: "center",
                    justifyContent: "center",
                  }}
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
          </TouchableOpacity>
        </Modal>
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
