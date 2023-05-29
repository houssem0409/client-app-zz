import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable, Modal } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";
import PizzaDetailImage from "./PizzaDetailImage";
import { NavigationContext } from "@react-navigation/native";
import { pizzaCompositionData } from "../../utils";
import { useStore } from "react-redux";
import { Store } from "redux";
import IconMoins from "react-native-vector-icons/Ionicons";
import ModalNotification from "../modals/ModalNotification";
import MinusImg from "./../../assets/minus.svg";
import PlusImg from "./../../assets/plusIcon.svg";

import AnimatedLottieView from "lottie-react-native";
import Pizza from "../../utils/interfaces/Pizza";
import { getPizzaBySize } from "../../services/Pizza.service";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { color } from "react-native-reanimated";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
interface props {
  setModalHidden: (args: boolean) => void;
  myQuantity: number;
  dosetMyQuantity: (args: number) => void;
  setPizzaSize: (args: string) => void;
  pizzaSize: string;
  modalhidden: boolean;
  selectedPizza: Pizza;
  setSelectedPizza: (args: Pizza) => void;
}
const DefaultPizzaCommande = ({
  setModalHidden,
  myQuantity,
  dosetMyQuantity,
  setPizzaSize,
  pizzaSize,
  modalhidden,
  selectedPizza,
  setSelectedPizza,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const {
    sellingType,
    networkError,
    setNetworkError,
    screenRedirection,
    setScreenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const store = useStore() as Store;
  const [animation, setAnimation] = useState(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const startAnimation = () => {
    setAnimation(true);
    setTimeout(() => {
      setAnimation(false);
      dosetMyQuantity(1);
      setPizzaSize("Medium");

      setModalHidden(false);
    }, 1000);
  };

  const doAddOrder = () => {
    const objCopy = { ...selectedPizza };
    objCopy.quantity = myQuantity;

    try {
      store.dispatch({
        type: "orderSlice/add",
        payload: { pizza: [objCopy] },
      });
      startAnimation();
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  const doGetSmallType = () => {
    getPizzaBySize(selectedPizza?.name, "Small")
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setModalHidden(false);

          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response.success) {
          setPizzaSize("Small");

          response.content.pizzas.quantity = 1;

          setSelectedPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doGetMediumType = () => {
    getPizzaBySize(selectedPizza?.name, "Medium")
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setModalHidden(false);

          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response.success) {
          setPizzaSize("Medium");

          response.content.pizzas.quantity = 1;

          setSelectedPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doGetLargeType = () => {
    getPizzaBySize(selectedPizza?.name, "Large")
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setModalHidden(false);

          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response.success) {
          setPizzaSize("Large");
          response.content.pizzas.quantity = 1;
          setSelectedPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const personaliserAction = () => {
    if (typeof selectedPizza == "object") {
      const objCopy = { ...selectedPizza };
      objCopy.quantity = myQuantity;
      try {
        store.dispatch({
          type: "basketSlice/add",
          payload: { selectedPizza: objCopy },
        });
        setPizzaSize("Medium");
        setModalHidden(false);
        navigation.navigate("PizzaTopping");
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };

  useEffect(() => {
    setPizzaSize("Medium");
    return () => {
      dosetMyQuantity(1);
      setPizzaSize("Medium");
    };
  }, []);

  return (
    <Modal
      visible={modalhidden}
      transparent={true}
      animationType="fade"
      testID="ModalPicker"
    >
      {animation ? (
        <View
          testID="ModalbackgroundTouch"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <View style={styles.highContainer}>
            <View testID="container-test-id" style={[styles.container]}>
              <View style={{ flex: 1 }}>
                <AnimatedLottieView
                  source={require("./../../assets/lottie-animations/order-to-cart.json")}
                  autoPlay
                  loop
                  duration={1500}
                  style={{ alignSelf: "center", width: "80%" }}
                />
              </View>

              <View
                style={{
                  justifyContent: "center",
                  alignSelf: "center",
                  flex: 1,
                  width: "80%",
                }}
              >
                <AppText fontSize={24} style={{ textAlign: "center" }}>
                  votre commande a été ajoutée au panier
                </AppText>
              </View>
            </View>
          </View>
        </View>
      ) : (
        <View
          testID="ModalbackgroundTouch"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          {showSuccess && (
            <ModalNotification
              title="success"
              message="order passed successfuly :D ! "
              setShowSuccess={setShowSuccess}
            />
          )}

          <View style={styles.highContainer}>
            <View testID="container-test-id" style={[styles.container]}>
              <View style={{ width: "100%", paddingHorizontal: 10, flex: 2 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    height: "10%",
                  }}
                >
                  <View style={{ flex: 0.5 }}></View>
                  <View style={{ flex: 2, justifyContent: "center" }}>
                    <AppText
                      fontSize={18}
                      fontWeight={600}
                      style={{ textAlign: "center" }}
                    >
                      {" "}
                      Pizza {selectedPizza?.name?.substring(4)}
                    </AppText>
                  </View>
                  <View style={{ justifyContent: "center", flex: 0.5 }}>
                    <Pressable
                      style={styles.closebtn}
                      onPress={() => {
                        setModalHidden(false);
                        setPizzaSize("Medium");
                        dosetMyQuantity(1);
                      }}
                    >
                      <Icon name="close" size={18} />
                    </Pressable>
                  </View>
                </View>
                <View style={styles.defaultpizzawrapper}>
                  <PizzaDetailImage selectedPizza={selectedPizza} />
                </View>
                <View style={styles.pizzaDetails}>
                  <AppText
                    fontSize={16}
                    fontWeight={600}
                    style={{ marginLeft: 5, alignSelf: "center" }}
                  >
                    Quantité
                  </AppText>

                  <View style={styles.ViewPizzaQuantity}>
                    <Pressable>
                      <MinusImg
                        disabled={myQuantity == 1 ? true : false}
                        onPress={() => dosetMyQuantity(myQuantity - 1)}
                      />
                    </Pressable>

                    <AppText
                      fontSize={18}
                      fontWeight={600}
                      style={{ width : "50%", textAlign: "center" }}
                    >
                      {myQuantity}
                    </AppText>

                    <PlusImg onPress={() => dosetMyQuantity(myQuantity + 1)} />
                  </View>
                </View>
                <View style={{ marginLeft: 5, height: "18%" }}>
                  <AppText
                    fontWeight={400}
                    fontSize={14}
                    style={styles.descriptionText}
                  >
                    {pizzaCompositionData(selectedPizza)}
                  </AppText>
                </View>
                <View style={styles.pizzaSelectSizePersonaliserView}>
                  <Pressable style={styles.smallMediumLargebtn}>
                    <Pressable
                      testID="S-btn-test-id"
                      onPress={() => doGetSmallType()}
                      style={[
                        pizzaSize == "Small" && {
                          backgroundColor: themeColors.yellowGold,
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 500,
                        },
                        {
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 30,
                        },
                      ]}
                    >
                      <Text style={styles.smlText}>S</Text>
                    </Pressable>
                    <Pressable
                      testID="M-btn-test-id"
                      onPress={() => doGetMediumType()}
                      style={[
                        pizzaSize == "Medium" && {
                          backgroundColor: themeColors.yellowGold,
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 500,
                        },
                        {
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 30,
                        },
                      ]}
                    >
                      <Text style={styles.smlText}>M</Text>
                    </Pressable>
                    <Pressable
                      testID="L-btn-test-id"
                      onPress={() => doGetLargeType()}
                      style={[
                        pizzaSize == "Large" && {
                          backgroundColor: themeColors.yellowGold,
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 500,
                        },
                        {
                          height: 34,
                          width: 34,
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 30,
                        },
                      ]}
                    >
                      <Text style={styles.smlText}>L</Text>
                    </Pressable>
                  </Pressable>
                  <Pressable
                    style={styles.personaliserBtn}
                    onPress={personaliserAction}
                  >
                    <AppText
                      fontSize={14}
                      fontWeight={500}
                      style={{ lineHeight: 24 }}
                    >
                      Personaliser
                    </AppText>
                  </Pressable>
                </View>
              </View>
              <View
                style={{
                  // height: "50%",
                  flex: 1,
                  width: "100%",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  bottom: 0,
                }}
              >
                <View
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#FFF5E1",
                    paddingVertical: 20,
                    bottom: 0,
                  }}
                >
                  <View style={styles.priceView}>
                    <AppText fontSize={24} fontWeight={600}>
                      {selectedPizza?.Price} DT
                    </AppText>
                    <Pressable style={styles.commanderBtn} onPress={doAddOrder}>
                      <AppText
                        fontSize={16}
                        fontWeight={600}
                        style={styles.commanderText}
                      >
                        Ajouter au panier
                      </AppText>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      )}
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "50%",
    backgroundColor: "white",
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    bottom: 0,
    paddingTop: 5,
  },
  input: {
    height: 65,
    width: "90%",
    alignSelf: "center",
    borderColor: themeColors.grayBorderInput,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 10,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
  highContainer: {
    marginTop: "0%",
    width: "98%",
    justifyContent: "flex-end",
    alignSelf: "center",
    height: "100%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
  },
  // container: {
  //   marginTop: "70%",
  //   width: "98%",
  //   justifyContent: "flex-start",
  //   alignSelf: "center",
  //   height: WINDOW_HEIGHT * 0.55,
  //   borderRadius: 15,
  //   borderStyle: "solid",
  //   borderColor: themeColors.TextColor,
  //   backgroundColor: "white",
  // },
  closebtn: {
    height: 25,
    justifyContent: "center",
    alignSelf: "flex-end",
    borderRadius: 12,
    alignItems: "flex-end",
  },
  defaultpizzawrapper: { height: "40%", width: "100%", marginTop: 10 },
  pizzaDetails: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    height: "10%",
  },
  pizzaTitle: { fontSize: 16, fontWeight: "600" },
  ViewPizzaQuantity: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    alignSelf: "center",
    width: 100,
  },

  moinsBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  plusBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  descriptionText: { fontSize: 12, fontWeight: "400" },
  pizzaSelectSizePersonaliserView: {
    height: "15%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smallMediumLargebtn: {
    height: 34,
    width: 112,
    backgroundColor: "#FFF8EF",
    borderRadius: 22,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  smlText: { fontSize: 14, fontWeight: "700" },
  sizeSelector: {
    height: 37,
    width: 37,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    borderColor: "#FBDEB9",
    borderStyle: "solid",
    borderWidth: 1,
  },
  personaliserBtn: {
    height: 40,
    width: 111,
    backgroundColor: themeColors.personaliserColor,
    marginRight: 5,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FEBF3F",
  },
  personaliserText: { fontSize: 11, fontWeight: "700" },
  priceView: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  commanderBtn: {
    height: WINDOW_HEIGHT * 0.065,
    width: 166,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 6,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
  },
  commanderText: {
    lineHeight: 24,
    color: themeColors.TextColor,
  },
  moinsBtn: {
    backgroundColor: themeColors.yellowGold,
    height: 34,
    width: 34,
    borderRadius: (10 * WINDOW_HEIGHT) / 500,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 15,
  },
});
export default DefaultPizzaCommande;
