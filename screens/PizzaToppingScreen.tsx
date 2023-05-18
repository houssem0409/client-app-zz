import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
  Pressable,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import ListCheese from "../components/ListIngredients/ListCheese";
import { Dimensions } from "react-native";
import ListLegume from "../components/ListIngredients/ListLegume";
import PizzaComposition from "../components/PizzaCards/PizzaComposition";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import ModalFavorite from "../components/modals/ModalFavorite";
import { themeColors } from "../utils/Theme/Colors";
import ListMain from "../components/ListIngredients/ListMain";
import AppButton from "../components/Buttons/AppButton";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { IngrediantStocked } from "../utils/mock/PizzaClientDataList";
import SizeToppingBar from "../components/SizeToppingBar";
import ReToppingIcon from "react-native-vector-icons/Feather";

import SelectedIngrediantButtons from "../components/SelectedIngrediantButtons";
import { listIngrediants } from "../utils/mock/IngrediantFakeData";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import Topping from "../utils/interfaces/Topping";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import BoxList from "../components/ListIngredients/BoxList";
import ModalResetIngrediants from "../components/modals/ModalResetIngrediants";
const windowHeight = Dimensions.get("window").height;

export const PizzaToppingScreen = (): React.ReactElement => {
  const [state, setState] = useState("Topping");
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);
  const [clickedCheese, setClickedCheese] = useState<Topping>();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modalSwitch, setModalSwitch] = useState(false);
  const [modalResetIngrediants, setModalResetIngrediants] = useState(false);
  const [toppingsEmpty, setToppingsEmpty] = useState(false);
  const store = useStore() as Store;

  const navigation: any = React.useContext(NavigationContext);
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const resetStore = () => {
    setModalResetIngrediants(true);
  };

  const PizzaState = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );

  const isFocused = useIsFocused();

  useEffect(() => {
    if (PizzaState.length > 0) {
      if (PizzaState[0].toppings.length <= 0) {
        setToppingsEmpty(true);
      } else {
        setToppingsEmpty(false);
      }
    }
  }, [isFocused, toppingsEmpty, PizzaState]);
  return (
    <View style={{ flex: 1 }}>
      {/* <BoxList/> */}
      <View testID="Pizza-topping-container-test-id" style={[styles.container]}>
        <View style={{ height: "95%" }}>
          <View testID="Pizza-topping-header-test-id" style={styles.header}>
            <HomeHeader
              showTotal={false}
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>
          {/* <View testID="Pizza-topping-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View> */}
          <View style={{ height: "100%", width: "100%" }}>
            <SizeToppingBar
              setModalFavoriteHidden={setModalFavoriteHidden}
              state="topping"
              sellingType={sellingType}
              screenName="PizzaTopping"
            />
            <View
              style={{
                height: WINDOW_HEIGHT * 0.06,
                width: WINDOW_HEIGHT * 0.06,
                position: "absolute",
                zIndex: 3,
                justifyContent: "center",
                alignContent: "flex-end",
                alignSelf: "flex-end",
                marginLeft: 10,
                left: 5,
                top: WINDOW_HEIGHT * 0.12,
              }}
            >
              <Pressable
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderColor: "#FEBF3F",
                  justifyContent: "center",
                  borderRadius: 40,
                  alignItems: "center",
                  marginTop: 15,
                }}
                disabled={toppingsEmpty}
                onPress={() => resetStore()}
              >
                <ReToppingIcon
                  name="rotate-ccw"
                  size={20}
                  style={{ alignSelf: "center" }}
                />
              </Pressable>
            </View>

            <View
              testID="Pizza-topping-pizza-composition-test-id"
              style={styles.pizzaWrapper}
            >
              <PizzaComposition />
            </View>
            <View style={styles.selectIngredient}>
              <SelectedIngrediantButtons
                sellingType={sellingType}
                setIngrediantType={setIngrediantType}
                ingrediantType={ingrediantType}
              />
            </View>
            <View
              testID="Pizza-topping-ingrediants-settings-test-id"
              style={styles.ingrediantSetting}
            >
              <View style={styles.ingredients}>
                {ingrediantType == "fromage" ? (
                  <ListCheese
                    setClickedCheese={setClickedCheese}
                    clickedCheese={clickedCheese}
                  />
                ) : (
                  <View style={{ height: "100%" }}></View>
                )}
                {ingrediantType == "légumes" ? (
                  <ListLegume
                    setClickedCheese={setClickedCheese}
                    clickedCheese={clickedCheese}
                  />
                ) : (
                  <View style={{ height: "100%" }}></View>
                )}

                {ingrediantType == "viande" ? (
                  <ListMain
                    setClickedCheese={setClickedCheese}
                    clickedCheese={clickedCheese}
                  />
                ) : (
                  <View style={{ height: "100%" }}></View>
                )}
              </View>
            </View>

            <View style={{ width: "100%", paddingHorizontal: 15 }}>
              <AppButton
                testID="Pizza-topping-next-btn-test-id"
                onPress={() => navigation.navigate("PizzaOrder")}
                title={"Suivant"}
                color={themeColors.btnGreen}
                textColor={themeColors.whiteColor}
                fontSize={16}
                fontWeigth={600}
                style={[
                  sellingType == "delivery"
                    ? { backgroundColor: themeColors.btnGreen }
                    : { backgroundColor: themeColors.btnGreen },
                  styles.startBtn,
                ]}
              />
            </View>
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
              <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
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
          <ModalFavorite setModelHiddenAddress={setModalFavoriteHidden} />
        </Modal>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal visible={modalSwitch} transparent={true} animationType="fade">
          <ModalSwitch setModalSwitch={setModalSwitch} />
        </Modal>
      </View>
      {/* <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
      </View> */}
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={modalResetIngrediants}
          transparent={true}
          animationType="fade"
        >
          <ModalResetIngrediants setModalSwitch={setModalResetIngrediants} />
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
    height: "8%",
    justifyContent: "center",
    alignItems: "center",
  },
  head: {
    height: "9%",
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
    paddingVertical: 5,
    width: "100%",
    justifyContent: "center",
    alignContent: "center",
  },
  ingredients: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    height: "90%",
    justifyContent: "flex-end",
  },
  ingrediantSetting: {
    height: "29%",
    width: "100%",
    alignItems: "flex-end",
    justifyContent: "flex-start",
  },
  ingrediants: {
    justifyContent: "space-evenly",
    alignItems: "center",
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
    height: WINDOW_HEIGHT * 0.065,
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 9,
    borderStyle: "solid",
    borderColor: themeColors.btnGreen,
    alignItems: "center",
  },
  pizzaWrapper: {
    width: "100%",
    height: "31%",
    justifyContent: "center",
  },
});
