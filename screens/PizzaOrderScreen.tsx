import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  KeyboardAvoidingView,
} from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import LottieView from "lottie-react-native";

import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import PizzaComposition from "../components/PizzaCards/PizzaComposition";
import IngrediantsComposition from "../components/ListIngredients/IngrediantsComposition";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import SaveAsFavoriteCard from "../components/modals/SaveAsFavoriteCard";
import QuantityCard from "../components/card/QuantityCard";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { getPizzaBySize } from "../services/User.service";
import { number, string } from "yup";
import ModalSwitch from "../components/modals/ModalSwitch";
import AnimatedLottieView from "lottie-react-native";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
export const PizzaOrderScreen = () => {
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [myQuantity, setMyQuantity] = useState(1);
  const [modalSwitch, setModalSwitch] = useState(false);

  const [pizza, setPizza] = useState({
    Price: number,
    doughPrice: number,
    id: string,
    name: string,
    quantity: number,
    size: string,
    toppings: [],
  });
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  const store = useStore() as Store;
  const [animation, setAnimation] = useState(false);
  const state = useSelector((state: any) => state.entities.basketSlice.product);

  const equalsCheck = (a, b) => {
    return JSON.stringify(a) === JSON.stringify(b);
  };
  const startAnimation = () => {
    setAnimation(true);
    setTimeout(() => {
      setAnimation(false);
      navigation.navigate("RootPizzaCycle", {
        screen: "Home",
      });
    }, 3000);
  };
  const doAddProductToBasket = () => {
    if (state.length > 0) {
      if (equalsCheck(pizza.toppings, state[0].toppings)) {
        try {
          store.dispatch({
            type: "orderSlice/add",
            payload: { pizza: state },
          });
          startAnimation();
        } catch (error) {
          console.log("errorrrr ------------------------------------", error);
        }
      } else {
        const objCopy = { ...state[0] };
        objCopy.name = "PZZ_Custum";

        try {
          store.dispatch({
            type: "orderSlice/add",
            payload: { pizza: [objCopy] },
          });
          startAnimation();
        } catch (error) {
          console.log("errorrrr ------------------------------------", error);
        }
      }
    }
  };
  const doGetPizzaByType = (name, size) => {
    getPizzaBySize(name, size)
      .then((response) => {
        if (response.success) {
          response.content.pizzas.quantity = 1;

          setPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    doGetPizzaByType(state[0].name, state[0].size);
  }, []);

  return (
    <KeyboardAvoidingView behavior="height" style={{ flex: 1, height: "100%" }}>
      {animation ? (
        <View style={[styles.container]}>
          <View
            testID="Pizza-order-screen-header-test-id"
            style={styles.header}
          >
            <HomeHeader testId="Header" showTotal={true} />
          </View>
          <View testID="Pizza-order-screen-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>
          <LottieView
            source={require("./../assets/lottie-animations/order-to-cart.json")}
            autoPlay
            loop
            style={{ alignSelf: "center" }}
          />
        </View>
      ) : (
        <View
          testID="Pizza-order-screen-container-test-id"
          style={[styles.container]}
        >
          <View style={{ height: "90%" }}>
            <View
              testID="Pizza-order-screen-header-test-id"
              style={styles.header}
            >
              <HomeHeader testId="Header" showTotal={true} />
            </View>
            <View testID="Pizza-order-screen-head-test-id" style={styles.head}>
              <HomeHead
                setModelHiddenAddress={setModelHiddenAddress}
                setModalSwitch={setModalSwitch}
              />
            </View>
            <View
              testID="Pizza-order-screen-size-topping-test-id"
              style={styles.sizetoppingview}
            >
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
                  <Text style={styles.sizeText}>Size</Text>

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
            <View
              testID="Pizza-order-screen-ingrediants-composition-test-id"
              style={styles.ingrediantComposition}
            >
              <IngrediantsComposition />
            </View>
            <View
              testID="Pizza-order-screen-pizza-wrapper"
              style={styles.pizzaWrapper}
            >
              <PizzaComposition />
            </View>

            <View
              testID="Pizza-order-screen-edit-save-btn-test-id"
              style={styles.editsavebtn}
            >
              <AppButton
                onPress={() => navigation.navigate("PizzaTopping")}
                title={"Modifier"}
                textColor={themeColors.TextColor}
                fontSize={12}
                fontWeigth={700}
                style={[
                  sellingType == "delivery"
                    ? { backgroundColor: themeColors.quaternary }
                    : { backgroundColor: themeColors.secondaryPink },
                  styles.btnEdit,
                ]}
                width="49%"
              />
              <AppButton
                onPress={() => setModalSaveHidden(true)}
                title={"Sauvegarder comme favorite"}
                color={themeColors.primaryColor}
                textColor={themeColors.TextColor}
                fontSize={12}
                fontWeigth={700}
                style={[
                  sellingType == "delivery"
                    ? {
                        backgroundColor: themeColors.quaternary,
                        borderColor: themeColors.quaternary,
                      }
                    : { backgroundColor: themeColors.secondaryPink },
                  styles.btnsauvgarder,
                ]}
                width="49%"
              />
            </View>
            <View
              testID="Pizza-order-screen-add-to-basket-test-id"
              style={styles.addToBasket}
            >
              <View style={styles.basketWrapper}>
                <QuantityCard
                  sellingType={sellingType}
                  setMyQuantity={setMyQuantity}
                  myQuantity={myQuantity}
                />
                <AppButton
                  onPress={doAddProductToBasket}
                  title={"Ajouter à mon panier"}
                  color={themeColors.primaryColor}
                  textColor={
                    sellingType == "delivery"
                      ? themeColors.TextColor
                      : themeColors.whiteColor
                  }
                  fontSize={20}
                  fontWeigth={700}
                  style={[
                    sellingType == "delivery"
                      ? {
                          backgroundColor: themeColors.yellowGold,
                          borderColor: themeColors.yellowGold,
                        }
                      : {
                          backgroundColor: themeColors.primaryRedColor,
                          borderColor: themeColors.primaryRedColor,
                        },
                    styles.addToBasketBtn,
                  ]}
                  width="49%"
                />
              </View>
            </View>
          </View>
        </View>
      )}

      <View testID="Pizza-order-screen-modal-saveFavorite-test-id">
        <Modal
          visible={modalsavehidden}
          transparent={true}
          animationType="fade"
        >
          <SaveAsFavoriteCard
            pizza={state}
            sellingType={sellingType}
            modalsavehidden={modalsavehidden}
            setModalSaveHidden={setModalSaveHidden}
          />
        </Modal>
      </View>
      <View testID="Pizza-order-screen-modal-edit-address-test-id">
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
        </Modal>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal visible={modalSwitch} transparent={true} animationType="fade">
          <ModalSwitch setModalSwitch={setModalSwitch} />
        </Modal>
      </View>
    </KeyboardAvoidingView>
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
  sizetopping: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
  },

  sizeText: {
    color: "black",
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "700",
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
    height: WINDOW_HEIGHT * 0.05,
    width: 106,
    borderRadius: 24,
    borderWidth: 0.6,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
    borderColor: themeColors.quaternary,
  },
  btnsauvgarder: {
    height: WINDOW_HEIGHT * 0.05,
    width: 215,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.quaternary,
    borderStyle: "solid",
    justifyContent: "center",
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
  moinsBtn: {
    height: 22,
    width: 22,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  addToBasketBtn: {
    height: WINDOW_HEIGHT * 0.08,
    width: 263,
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  plusBtn: {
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
  startBtn: {
    height: WINDOW_HEIGHT * 0.05,
    width: "90%",
    justifyContent: "center",
    backgroundColor: themeColors.primaryColor,
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
  },

  ingrediantComposition: {
    width: "100%",
    height: "15%",
    justifyContent: "flex-end",
  },
  pizzaWrapper: {
    width: "100%",
    height: "30%",
    justifyContent: "flex-end",
  },
});
