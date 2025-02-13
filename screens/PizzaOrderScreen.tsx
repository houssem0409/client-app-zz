import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Modal,
  KeyboardAvoidingView,
} from "react-native";
import IconSave from "react-native-vector-icons/MaterialCommunityIcons";
import HomeHeader from "../components/headers/HomeHeader";
import IngrediantsComposition from "../components/ListIngredients/IngrediantsComposition";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import SaveAsFavoriteCard from "../components/modals/SaveAsFavoriteCard";
import QuantityCard from "../components/card/QuantityCard";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { number, string } from "yup";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { getPizzaBySize } from "../services/Pizza.service";
import SizeToppingBar from "../components/SizeToppingBar";
import ModalFavorite from "../components/modals/ModalFavorite";
import AppText from "../components/Buttons/AppText";
import PizzaCompositionOrder from "../components/PizzaCards/PizzaCompositionOrder";
import { LinearGradient } from "expo-linear-gradient";
import {
  getFirstStringAfterFirstUnderscore,
  getFirstStringAfterSecondUnderscore,
  OnepizzaZZPriceCaluculate,
} from "../utils";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import useAppStateListener from "../utils/useAppStateListener";
export const PizzaOrderScreen = (): React.ReactElement => {
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [myQuantity, setMyQuantity] = useState(1);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);

  const {
    sellingType,
    networkError,
    setNetworkError,
    setScreenRedirection,
    modalSwitch,
    setModalSwitch,
  } = React.useContext(AppContext) as AppContextType;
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
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );

  const equalsCheck = (a, b) => {
    return JSON.stringify(a) === JSON.stringify(b);
  };

  const doAddProductToBasket = () => {
    if (state?.length > 0) {
      if (equalsCheck(pizza?.toppings, state?.[0]?.toppings)) {
        if (state?.[0]?.name == "PZZ_Start") {
          const objCopy = { ...state[0] };
          objCopy.name = "Pizza Personaliser";

          try {
            store.dispatch({
              type: "orderSlice/add",
              payload: { pizza: [objCopy] },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          } finally {
            navigation.navigate("RootPizzaCycle", {
              screen: "Home",
            });
          }
        } else {
          console.log(".state[0] =========================" , state[0]?.type);
          
          const objCopy = { ...state[0] };
          objCopy.name =
          state[0]?.type == "Pizza" ? "Pizza" + " " + getFirstStringAfterFirstUnderscore(state[0].name) + " " :  getFirstStringAfterFirstUnderscore(state[0].name) + " ";


          try {
            store.dispatch({
              type: "orderSlice/add",
              payload: { pizza: [objCopy] },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          } finally {
            navigation.navigate("RootPizzaCycle", {
              screen: "Home",
            });
          }
        }
      } else {
        if (state?.[0]?.name == "PZZ_Start") {
          const objCopy = { ...state[0] };
          objCopy.name = "Pizza Personaliser";

          try {
            store.dispatch({
              type: "orderSlice/add",
              payload: { pizza: [objCopy] },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          } finally {
            navigation.navigate("RootPizzaCycle", {
              screen: "Home",
            });
          }
        } else {
          const objCopy = { ...state[0] };

          objCopy.name =
          state[0]?.type == "Pizza"
              ? "Pizza" + " " +
                getFirstStringAfterFirstUnderscore(objCopy.name) +
                " " +
                "Personaliser"
              : "" +
                " " +
                getFirstStringAfterFirstUnderscore(objCopy.name) +
                " " +
                "Personaliser";
          objCopy.Price = Number(OnepizzaZZPriceCaluculate(objCopy));
          try {
            store.dispatch({
              type: "orderSlice/add",
              payload: { pizza: [objCopy] },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          } finally {
            navigation.navigate("RootPizzaCycle", {
              screen: "Home",
            });
          }
        }
      }
    }
  };
  /*************************************** */
  const doGetPizzaByType = async (name, size) => {
    const country = await getFromSecureStorage("country");
    getPizzaBySize(name, size, country)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("PizzaOrder");
          setNetworkError(true);
          return;
        }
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
    doGetPizzaByType(state?.[0]?.name, state?.[0]?.size);
  }, [networkError, isFocused]);

  const [appStateMessage, setAppStateMessage] = useState("");

  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === "active") {
      setAppStateMessage("App is now in the foreground.");
    } else if (nextAppState === "background") {
      setAppStateMessage("App is now in the background.");
    }
    console.log(`App state changed to: ${nextAppState}`);
  };

  // Use the hook

  const initStates = () => {
    setModalSaveHidden(false);
    setModalFavoriteHidden(false);
    setMyQuantity(1);
    setModelHiddenAddress(false);
  };

  useEffect(() => {
    if (isFocused) {
      initStates();
    }
  }, [isFocused]);

  useEffect(() => {
    return () => {
      initStates();
    };
  }, []);

  // Use the hook

  return (
    <View style={{ height: "100%" }}>
      <View style={{ height: "100%", flex: 1, backgroundColor: "white" }}>
        <View
          testID="Pizza-order-screen-container-test-id"
          style={[styles.container]}
        >
          <View style={{ height: "90%" }}>
            <View
              testID="Pizza-order-screen-header-test-id"
              style={styles.header}
            >
              <LinearGradient
                // Button Linear Gradient
                colors={
                  sellingType == "delivery"
                    ? ["#C6F4E9", "#ffffff"]
                    : ["#FEE3AC", "#ffffff"]
                }
                // style={{ height: "17%" }}
              >
                <HomeHeader
                  showTotal={false}
                  setModelHiddenAddress={setModelHiddenAddress}
                  setModalSwitch={setModalSwitch}
                />
              </LinearGradient>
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
            >
              <PizzaCompositionOrder />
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
              </View>
            </View>
            <View
              style={{ height: "24%", justifyContent: "flex-end", bottom: 0 }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingHorizontal: 15,
                  bottom: 65,
                }}
              >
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

                <Pressable
                  style={styles.btnsauvgarder}
                  onPress={() => setModalSaveHidden(true)}
                >
                  <IconSave name="content-save" size={22} color="white" />
                </Pressable>
              </View>
            </View>
          </View>
        </View>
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
    width: WINDOW_HEIGHT * 0.05,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.quaternary,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: "#159B7B",
  },

  addToBasket: {
    height: "15%",
    width: "100%",
    justifyContent: "center",
  },
  basketWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingHorizontal: 20,
    alignSelf: "center",
    alignItems: "center",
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
    width: "85%",
    borderRadius: 10,
    borderStyle: "solid",
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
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
    justifyContent: "center",
    paddingVertical: 5,
    height: "15%",
  },
  pizzaWrapper: {
    width: "100%",
    height: "45%",
    justifyContent: "flex-end",
  },
});
