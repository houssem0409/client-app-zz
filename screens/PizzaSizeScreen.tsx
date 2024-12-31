import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image, Modal } from "react-native";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import ModalFavorite from "../components/modals/ModalFavorite";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import SizeToppingBar from "../components/SizeToppingBar";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";

import SizeButtons from "../components/SizeButtons";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import { getPizzaBySize } from "../services/Pizza.service";
import Pizza from "../utils/interfaces/Pizza";
import { LinearGradient } from "expo-linear-gradient";
import AnimatedLottieView from "lottie-react-native";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { capitalizeFirstLetter } from "../utils";
const windowHeight = Dimensions.get("window").height;
export const PizzaSizeScreen = (): React.ReactElement => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({
    size: "Small",
    price: 4,
  });
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);
  const [showError, setShowError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const store = useStore() as Store;

  const pizzaArray = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );
  const [smallPizza, setSmallPizza] = useState<Pizza>();
  const [mediumPizza, setMediumPizza] = useState<Pizza>();
  const [largePizza, setLargePizza] = useState<Pizza>();
  const {
    sellingType,
    networkError,
    setNetworkError,
    setScreenRedirection,
    modalSwitch,
    setModalSwitch,
  } = React.useContext(AppContext) as AppContextType;
  const [LoadSmall, setLoadSmall] = useState(false);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const handlePizzaSize = (value: any) => {
    if (value.size == "Small" && pizzaArray.length > 0 && Boolean(smallPizza)) {
      const currentPizza = pizzaArray[0];

      try {
        const newPizza = { ...smallPizza };

        newPizza.quantity = currentPizza?.quantity;

        store.dispatch({
          type: "basketSlice/updatePizza",
          payload: { currentPizza, newPizza },
        });
        setPizzaPriceSize(value);
      } catch (error) {
        console.log("error redux store", error);
      }
    } else if (
      value.size == "Medium" &&
      pizzaArray.length > 0 &&
      Boolean(mediumPizza)
    ) {
      const currentPizza = pizzaArray[0];

      try {
        const newPizza = { ...mediumPizza };

        newPizza.quantity = currentPizza?.quantity;

        store.dispatch({
          type: "basketSlice/updatePizza",
          payload: { currentPizza, newPizza },
        });
        setPizzaPriceSize(value);
      } catch (error) {
        console.log("error redux store", error);
      }
    }
    if (value.size == "Large" && pizzaArray.length > 0 && Boolean(largePizza)) {
      const currentPizza = pizzaArray[0];

      try {
        const newPizza = { ...largePizza };

        newPizza.quantity = currentPizza?.quantity;

        store.dispatch({
          type: "basketSlice/updatePizza",
          payload: { currentPizza, newPizza },
        });
        setPizzaPriceSize(value);
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };

  const isFocused = useIsFocused();
  const getCountry = async () => {
    const country = getFromSecureStorage("country");
    return country;
  };
  useEffect(() => {
    getCountry()
      .then((response) => {
        console.log("res" , response);
        
        if (isFocused) {
          if (state.length > 0) {
            setLoadSmall(true);

            getPizzaBySize(state?.[0]?.name, "SMALL", capitalizeFirstLetter(response) )
              .then((response) => {
                if (response.status == 500) {
                  setScreenRedirection("PizzaSize");
                  setLoadSmall(false);
                  setNetworkError(true);
                  return;
                }
                if (!response.success) {
                  setShowError(true);
                  setLoadSmall(false);

                  setErrorMessage(response.message);
                  return;
                }
                if (response.success) {
                  setLoadSmall(false);

                  setSmallPizza(response.content.pizzas);
                }
              })
              .catch((error) => {
                setLoadSmall(false);

                console.log(error);
              });

            getPizzaBySize(state?.[0]?.name, "MEDIUM", capitalizeFirstLetter(response))
              .then((response) => {
                if (response.status == 500) {
                  setLoadSmall(false);
                  setScreenRedirection("PizzaSize");
                  setNetworkError(true);

                  return;
                }
                if (!response.success) {
                  setLoadSmall(false);

                  setShowError(true);
                  setErrorMessage(response.message);
                  return;
                }
                if (response.success) {
                  setLoadSmall(false);

                  setMediumPizza(response.content.pizzas);
                }
              })
              .catch((error) => {
                setLoadSmall(false);

                console.log(error);
              });

            getPizzaBySize(state?.[0]?.name, "LARGE", capitalizeFirstLetter(response))
              .then((response) => {
                if (response.status == 500) {
                  setScreenRedirection("PizzaSize");
                  setLoadSmall(false);
                  setNetworkError(true);
                  return;
                }
                if (!response.success) {
                  setShowError(true);
                  setLoadSmall(false);

                  setErrorMessage(response.message);

                  return;
                }
                if (response.success) {
                  setLoadSmall(false);

                  setLargePizza(response.content.pizzas);
                }
              })
              .catch((error) => {
                setLoadSmall(false);

                console.log(error);
              });
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {}, [isFocused]);

  useEffect(() => {
    if (pizzaArray.length > 0) {
      if (pizzaArray[0].size == "SMALL") {
        setPizzaPriceSize({ size: "Small", price: 4 });
      } else if (pizzaArray[0].size == "MEDIUM") {
        setPizzaPriceSize({ size: "Medium", price: 6 });
      } else {
        setPizzaPriceSize({ size: "Large", price: 8 });
      }
    } else {
    }
  }, [networkError, isFocused]);

  return (
    <View style={{ flex: 1 }}>
      <View testID="Pizza-size-container-test-id" style={[styles.container]}>
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <View style={{ height: "90%" }}>
          <View testID="Pizza-size-header-test-id" style={styles.header}>
            <LinearGradient
              colors={
                sellingType == "delivery"
                  ? ["#C6F4E9", "#ffffff"]
                  : ["#FEE3AC", "#ffffff"]
              }
            >
              <HomeHeader
                showTotal={false}
                setModelHiddenAddress={setModelHiddenAddress}
                setModalSwitch={setModalSwitch}
              />
            </LinearGradient>
          </View>

          {LoadSmall ? (
            <AnimatedLottieView
              source={require("./.././assets/lottie-animations/preloader_art_pizza.json")}
              autoPlay
              loop
              style={styles.loadingStyle}
            />
          ) : (
            <View testID="Pizza-size-body-test-id" style={{ height: "100%" }}>
              <SizeToppingBar
                setModalFavoriteHidden={setModalFavoriteHidden}
                state="size"
                sellingType={sellingType}
                screenName="PizzaSize"
              />
              <View style={{ height: "5%", width: "100%" }}></View>
              <View style={styles.viewImage}>
                <View style={styles.breadContainer}>
                  <View style={styles.breadWrapper}>
                    <View
                      style={[
                        pizzaPriceSize.size == "Small"
                          ? {
                              height: windowHeight * 0.25,
                              width: windowHeight * 0.25,
                            }
                          : pizzaPriceSize.size == "Medium"
                          ? {
                              height: windowHeight * 0.36,
                              width: windowHeight * 0.36,
                            }
                          : pizzaPriceSize.size == "Large" && {
                              height: windowHeight * 0.48,
                              width: windowHeight * 0.48,
                            },
                        {
                          justifyContent: "center",
                          alignItems: "center",
                          alignSelf: "center",
                        },
                      ]}
                    >
                      <Image
                        style={{ height: "100%", width: "100%" }}
                        source={require("./../assets/Bread_1.png")}
                      />
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.sizebtnView}>
                <View style={{ justifyContent: "center", height: "100%" }}>
                  <SizeButtons
                    pizzaPriceSize={pizzaPriceSize}
                    sellingType={sellingType}
                    handlePizzaSize={handlePizzaSize}
                    LoadSmall={LoadSmall}
                  />
                </View>
              </View>
              <View style={styles.btnWrapper}>
                <AppButton
                  onPress={() => navigation.navigate("PizzaTopping")}
                  title={"Continuer au ingredients"}
                  textColor={
                    sellingType == "delivery"
                      ? themeColors.whiteColor
                      : themeColors.whiteColor
                  }
                  fontSize={16}
                  fontWeigth={600}
                  style={[
                    sellingType == "delivery"
                      ? {
                          backgroundColor: themeColors.btnGreen,
                          borderColor: themeColors.btnGreen,
                        }
                      : {
                          backgroundColor: themeColors.btnGreen,
                          borderColor: themeColors.btnGreen,
                        },
                    styles.startBtn,
                  ]}
                  width="49%"
                />
              </View>
            </View>
          )}
        </View>
      </View>

      <View testID="Pizza-size-edit-address-test-id">
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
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
        <Modal visible={modalSwitch} transparent={true} animationType="fade">
          <ModalSwitch setModalSwitch={setModalSwitch} />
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
  },
  head: {
    height: "8%",
  },

  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "100%",
  },
  viewImage: {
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
  sizebtnView: {
    width: "100%",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 10,
    height: "20%",
  },

  sizesView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: "80%",
    width: "100%",
  },
  btnSize: {
    height: 80,
    width: 78,
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 6,
    borderColor: "#707070",
    borderStyle: "solid",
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
  startBtn: {
    height: WINDOW_HEIGHT * 0.065,
    width: "100%",
    justifyContent: "center",
    marginTop: 10,
    borderRadius: 8,
    borderStyle: "solid",
    alignItems: "center",
  },
  loadingStyle: {
    alignSelf: "center",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "15%",
    height: "40%",
  },
  breadContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    height: windowHeight * 0.38,
    width: windowHeight * 0.38,
    borderWidth: 1,
    borderColor: "#DADADA",
    borderRadius: 500,
  },
  breadWrapper: {
    height: windowHeight * 0.28,
    width: windowHeight * 0.28,
    borderWidth: 1,
    borderColor: "#DADADA",
    borderRadius: 500,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  btnWrapper: {
    width: "100%",
    paddingHorizontal: 15,
    height: "8%",
    justifyContent: "center",
  },
});
