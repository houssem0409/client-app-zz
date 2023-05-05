import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  Animated,
  KeyboardAvoidingView,
} from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import LottieView from "lottie-react-native";

import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import PizzaComposition from "../components/PizzaCards/PizzaComposition";
import IngrediantsComposition from "../components/ListIngredients/IngrediantsComposition";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import SaveAsFavoriteCard from "../components/modals/SaveAsFavoriteCard";
import QuantityCard from "../components/card/QuantityCard";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { number, string } from "yup";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import Pizza from "../utils/interfaces/Pizza";
import { getPizzaBySize } from "../services/Pizza.service";
import SizeToppingBar from "../components/SizeToppingBar";
import ModalFavorite from "../components/modals/ModalFavorite";
import AppText from "../components/Buttons/AppText";
import AnimatedLottieView from "lottie-react-native";
import { log } from "react-native-reanimated";
import { quantityInBasket } from "../utils";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
export const PizzaOrderScreen = (): React.ReactElement => {
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [myQuantity, setMyQuantity] = useState(1);
  const [modalSwitch, setModalSwitch] = useState(false);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const [pizza, setPizza] = useState({
    Price: number,
    doughPrice: number,
    id: string,
    name: string,
    quantity: number,
    size: string,
    toppings: [],
  });
  const store = useStore() as Store;
  const [animation, setAnimation] = useState(false);
  const [newAnimation, setNewAnimation] = useState(false);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const productsOrder = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );

  const [position] = useState(new Animated.Value(WINDOW_HEIGHT * 0.08));

  const moveViewToTop = () => {
    setNewAnimation(true);

    Animated.timing(position, {
      toValue: -WINDOW_HEIGHT * 0.007, // change this value to adjust the distance from bottom to top
      duration: 500, // change this value to adjust the duration of the animation
      useNativeDriver: true,
    }).start();
  };

  const equalsCheck = (a, b) => {
    return JSON.stringify(a) === JSON.stringify(b);
  };
  const startAnimation = () => {
    setNewAnimation(true);
    moveViewToTop();
    setTimeout(() => {
      setAnimation(false);
      navigation.navigate("RootPizzaCycle", {
        screen: "Home",
      });
    }, 625);
  };
  const doAddProductToBasket = () => {
    setNewAnimation(true)
    if (state.length > 0) {
      if (equalsCheck(pizza.toppings, state[0].toppings)) {
        try {
          store.dispatch({
            type: "orderSlice/add",
            payload: { pizza: state },
          });
        } catch (error) {
          console.log("errorrrr ------------------------------------", error);
        } finally{
          startAnimation();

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
  const isFocused = useIsFocused();

  useEffect(() => {
    setNewAnimation(false)
    doGetPizzaByType(state[0].name, state[0].size);

    return () => setNewAnimation(false);
  }, [networkError, isFocused]);
  console.log("position ===>", animation);

  return (
    <View style={{ height: "100%" }}>
      <View style={{ height: "100%", flex: 1, backgroundColor: "white" }}>
        {animation ? (
          <View style={[styles.container]}>
            <View
              testID="Pizza-order-screen-header-test-id"
              style={styles.header}
            >
              <HomeHeader
                showTotal={false}
                setModelHiddenAddress={setModelHiddenAddress}
                setModalSwitch={setModalSwitch}
              />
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
                <HomeHeader
                  showTotal={false}
                  setModelHiddenAddress={setModelHiddenAddress}
                  setModalSwitch={setModalSwitch}
                />
              </View>
              <View
                testID="Pizza-order-screen-head-test-id"
                style={styles.head}
              >
                <HomeHead
                  setModelHiddenAddress={setModelHiddenAddress}
                  setModalSwitch={setModalSwitch}
                />
              </View>

              <SizeToppingBar
                setModalFavoriteHidden={setModalFavoriteHidden}
                state="order"
                sellingType={sellingType}
                screenName="PizzaOrder"
              />
              <View
                testID="Pizza-order-screen-ingrediants-composition-test-id"
                style={styles.ingrediantComposition}
              >
                <IngrediantsComposition />
              </View>
              <Pressable
                testID="Pizza-order-screen-pizza-wrapper"
                style={styles.pizzaWrapper}
                onPress={moveViewToTop}
              >
                <PizzaComposition />
              </Pressable>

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
                  <AppText fontSize={14} fontWeight={400}>
                    Quantité
                  </AppText>
                  <AppButton
                    onPress={() => setModalSaveHidden(true)}
                    title={"Sauvegarder comme favorite"}
                    color={themeColors.primaryColor}
                    textColor={themeColors.whiteColor}
                    fontSize={14}
                    fontWeigth={400}
                    style={[
                      sellingType == "delivery"
                        ? {
                            backgroundColor: "#159B7B",
                            borderColor: "#159B7B",
                          }
                        : { backgroundColor: "#159B7B" },
                      styles.btnsauvgarder,
                    ]}
                    width="49%"
                  />
                </View>
              </View>

              <Animated.View
                style={{
                  height: "30%",
                  width: "100%",
                  justifyContent: "flex-start",
                  alignItems: "center",

                  transform: [{ translateY: position }],
                }}
              >
                {!newAnimation ? (
                  <AppButton
                    onPress={doAddProductToBasket}
                    title={"Ajouter au panier"}
                    color={themeColors.primaryColor}
                    textColor={
                      sellingType == "delivery"
                        ? themeColors.TextColor
                        : themeColors.TextColor
                    }
                    fontSize={16}
                    fontWeigth={700}
                    style={[
                      sellingType == "delivery"
                        ? {
                            backgroundColor: themeColors.yellowGold,
                            borderColor: themeColors.yellowGold,
                          }
                        : {
                            backgroundColor: themeColors.yellowGold,
                            borderColor: themeColors.yellowGold,
                          },
                      styles.addToBasketBtn,
                    ]}
                    width="49%"
                  />
                ) : null}
                <View
                  style={{
                    height: WINDOW_HEIGHT * 0.14,
                    width: "100%",
                    backgroundColor: "#FEBF3F",
                    position: "absolute",
                    bottom: 0,
                    zIndex: 1,
                  }}
                >
                  <Pressable
                    style={{
                      marginTop: WINDOW_HEIGHT * 0.0137,
                      marginLeft: WINDOW_HEIGHT * 0.0137,
                    }}
                    onPress={() =>
                      navigation.navigate("RootTabPanierCycleHome")
                    }
                  >
                    <AppText>Voir le panier</AppText>
                    <AppText>{`(${quantityInBasket(
                      productsOrder
                    )} produit)`}</AppText>
                  </Pressable>
                </View>
                <View
                  style={{
                    height: "100%",
                    width: "10%",
                    position: "absolute",
                    zIndex: 2,
                    right: 0,
                    top: 0,
                    justifyContent: "flex-start",
                  }}
                >
                  <AnimatedLottieView
                    source={require("./../assets/lottie-animations/pickup-order")}
                    autoPlay
                    loop
                    style={{
                      alignSelf: "center",
                      width: "100%",
                      height: "100%",
                      right: 0,
                    }}
                  />
                </View>
              </Animated.View>
            </View>
          </View>
        )}
      </View>

      <View testID="Pizza-order-screen-modal-saveFavorite-test-id">
        <Modal
          visible={modalsavehidden}
          transparent={true}
          animationType="fade"
          statusBarTranslucent={true}
        >
          <KeyboardAvoidingView behavior="padding" style={{ height: "100%" }}>
            <SaveAsFavoriteCard
              pizza={state}
              sellingType={sellingType}
              setModalSaveHidden={setModalSaveHidden}
            />
          </KeyboardAvoidingView>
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
      <View testID="Pizza-size-modalFavorite-test-id">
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
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    height: "90%",
  },
  header: {
    height: "8%",
  },
  head: {
    height: "10%",
  },
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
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
    alignItems: "center",
    justifyContent: "flex-end",
    height: "12%",
    width: "100%",
    alignSelf: "flex-end",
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
    width: "100%",
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.quaternary,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },

  addToBasket: {
    height: "12%",
    width: "100%",
    justifyContent: "center",
  },
  basketWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingHorizontal: 20,
    marginTop: 10,
    alignSelf: "center",
    alignItems: "center",
    paddingTop: 25,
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
    height: WINDOW_HEIGHT * 0.065,
    width: "90%",
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 3,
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

  ingrediantComposition: {
    width: "100%",
    height: "10%",
    justifyContent: "center",
  },
  pizzaWrapper: {
    width: "100%",
    height: "35%",
    justifyContent: "flex-end",
  },
});
