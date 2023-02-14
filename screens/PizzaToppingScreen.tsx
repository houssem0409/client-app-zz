import React, { useEffect, useState } from "react";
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
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { IngrediantStocked } from "../utils/mock/PizzaClientDataList";
import SizeToppingBar from "../components/SizeToppingBar";
import SelectedIngrediantButtons from "../components/SelectedIngrediantButtons";
import { listIngrediants } from "../utils/mock/IngrediantFakeData";
import { useSelector } from "react-redux";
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
  const [ingrediantList, setIngrediantList] =
    useState<IngrediantStocked[]>(listIngrediants);

     const stateStore = useSelector((state : any) => state.entities.basketSlice)
     console.log("state thisss",stateStore);
     
    useEffect(() => {


    }, [])
  return (
    <View style={{ flex: 1 }}>
      <View testID="Pizza-topping-container-test-id" style={[styles.container]}>
        <View style={{ height: "100%" }}>
          <View testID="Pizza-topping-header-test-id" style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View testID="Pizza-topping-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>
          <View style={{ height: "100%" }}>
            <SizeToppingBar
              testID="Pizza-topping-sizetopping-test-id"
              setModalFavoriteHidden={setModalFavoriteHidden}
              setState={setState}
              state={state}
              sellingType={sellingType}
            />

            <View
              testID="Pizza-topping-pizza-composition-test-id"
              style={styles.pizzaWrapper}
            >
              <PizzaComposition />
            </View>

            <View
              testID="Pizza-topping-ingrediants-settings-test-id"
              style={styles.ingrediantSetting}
            >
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
              testID="Pizza-topping-next-btn-test-id"
              onPress={() => navigation.navigate("PizzaOrder")}
              title={"suivant"}
              color={themeColors.btnGreen}
              textColor={themeColors.whiteColor}
              fontSize={20}
              fontWeigth={700}
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.btnGreen }
                  : { backgroundColor: themeColors.btnGreen },
                styles.startBtn,
              ]}
              width="49%"
            />
          </View>
        </View>
      </View>
      <View testID="Pizza-topping-edit-address-modal-test-id">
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
            <Modal
              visible={modelHiddenAddress}
              transparent={true}
              animationType="fade"
              testID="ModalPicker"
            >
              <ModalEditAddress
                setModelHiddenAddress={setModelHiddenAddress}
                modelHiddenAddress={modelHiddenAddress}
              />
            </Modal>
          </TouchableOpacity>
        </Modal>
      </View>
      <View testID="Pizza-topping-favorite-modal-test-id">
        <Modal
          visible={modalFavoriteHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalFavorite
            setModelHiddenAddress={setModalFavoriteHidden}
            modelHiddenAddress={modalFavoriteHidden}
          />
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
    width: "90%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.btnGreen,
    alignItems: "center",
  },
  pizzaWrapper: {
    width: "100%",
    height: "20%",
    justifyContent: "flex-end",
  },
});
