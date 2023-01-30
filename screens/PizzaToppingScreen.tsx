import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Pressable,
  Modal,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import ListCheese from "../components/ListIngredients/ListCheese";
import { Dimensions } from "react-native";
import ListLegume from "../components/ListIngredients/ListLegume";
import PizzaComposition from "../components/PizzaCards/PizzaComposition";
import DefaultPizza from "../components/PizzaCards/DefaultPizza";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import ModalFavorite from "../components/modals/ModalFavorite";
import { themeColors } from "../utils/Theme/Colors";
import ListMain from "../components/ListIngredients/ListMain";
import AppButton from "../components/Buttons/AppButton";
import Footer from "../components/footer/Footer";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { IngrediantStocked } from "../utils/mock/PizzaClientDataList";
import SizeToppingBar from "../components/SizeToppingBar";
import SelectedIngrediantButtons from "../components/SelectedIngrediantButtons";

const windowHeight = Dimensions.get("window").height;

export const PizzaToppingScreen = () => {
  const [state, setState] = useState("Topping");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);

  const navigation: any = React.useContext(NavigationContext);
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
  const [ingrediantList, setIngrediantList] = useState<IngrediantStocked[]>();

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

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <View style={{ height: "90%" }}>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>
          <View style={{ height: "100%" }}>
            <SizeToppingBar
              setModalFavoriteHidden={setModalFavoriteHidden}
              setState={setState}
              state={state}
              sellingType={sellingType}
            />

            <View style={styles.pizzaWrapper}>
              <PizzaComposition />
            </View>

            <View style={styles.ingrediantSetting}>
              <View style={styles.ingrediants}>
                <View style={styles.ingredients}>
                  {ingrediantType == "fromage" && (
                    <ListCheese
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                      setIngrediantList={setIngrediantList}
                      ingrediantList={ingrediantList}
                    />
                  )}
                  {ingrediantType == "légumes" && (
                    <ListLegume
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                      setIngrediantList={setIngrediantList}
                      ingrediantList={ingrediantList}
                    />
                  )}

                  {ingrediantType == "viande" && (
                    <ListMain
                      setClickedCheese={setClickedCheese}
                      clickedCheese={clickedCheese}
                      setIngrediantList={setIngrediantList}
                      ingrediantList={ingrediantList}
                    />
                  )}
                </View>
              </View>
              <View style={styles.selectIngredient}>
                <SelectedIngrediantButtons
                  sellingType={sellingType}
                  setIngrediantType={setIngrediantType}
                  ingrediantType={ingrediantType}
                />
              </View>
            </View>

            <AppButton
              onPress={() => navigation.navigate("PizzaOrder")}
              title={"suivant"}
              color={themeColors.primaryColor}
              textColor={themeColors.TextColor}
              fontSize={20}
              fontWeigth={700}
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.primaryColor }
                  : { backgroundColor: themeColors.primaryViolet },
                styles.startBtn,
              ]}
              width="49%"
            />
          </View>
        </View>
        <View style={{ height: "10%" }}>
          <Footer setSelectedTab={setSelectedTab} />
        </View>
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
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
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
  startBtn: {
    height: 40,
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
    alignItems: "center",
  },
  pizzaWrapper: {
    width: "100%",
    height: "20%",
    justifyContent: "flex-end",
  },
});
