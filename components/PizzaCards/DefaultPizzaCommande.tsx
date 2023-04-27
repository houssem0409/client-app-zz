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

import ModalNotification from "../modals/ModalNotification";

import AnimatedLottieView from "lottie-react-native";
import Pizza from "../../utils/interfaces/Pizza";
import { getPizzaBySize } from "../../services/Pizza.service";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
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

  const store = useStore() as Store;
  const [animation, setAnimation] = useState(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  const startAnimation = () => {
    setAnimation(true);
    setTimeout(() => {
      setAnimation(false);
      setModalHidden(false);
    }, 3000);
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
    setPizzaSize("Small");
    getPizzaBySize(selectedPizza?.name, "Small")
      .then((response) => {
        if (response.success) {
          response.content.pizzas.quantity = 1;

          setSelectedPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doGetMediumType = () => {
    setPizzaSize("Medium");
    getPizzaBySize(selectedPizza?.name, "Medium")
      .then((response) => {
        if (response.success) {
          response.content.pizzas.quantity = 1;

          setSelectedPizza(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const doGetLargeType = () => {
    setPizzaSize("Large");
    getPizzaBySize(selectedPizza?.name, "Large")
      .then((response) => {
        if (response.success) {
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
          <View testID="container-test-id" style={[styles.container]}>
            <AnimatedLottieView
              source={require("./../../assets/lottie-animations/order-to-cart.json")}
              autoPlay
              loop
              style={{ alignSelf: "center", width: "100%", height: "60%" }}
            />
            <View style={{ justifyContent: "center", alignSelf: "center" }}>
              <AppText fontSize={16} style={{ textAlign: "center" }}>
                votre commande a été ajoutée au panier
              </AppText>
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
          <View testID="container-test-id" style={[styles.container]}>
            <View style={{ width: "100%", padding: 10, height: "60%" }}>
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
                <AppText fontSize={16} fontWeight={700}>
                  Pizza {selectedPizza?.name?.substring(4)}
                </AppText>
                <View style={styles.ViewPizzaQuantity}>
                  <AppButton
                    disabled={myQuantity == 1 ? true : false}
                    testID="minus-btn-test-id"
                    onPress={() => dosetMyQuantity(myQuantity - 1)}
                    title={"-"}
                    color={themeColors.primaryGray}
                    textColor={themeColors.TextColor}
                    fontSize={18}
                    fontWeigth={700}
                    style={styles.moinsBtn}
                    width="49%"
                  />
                  <AppText fontSize={18} fontWeight={700}>
                    {myQuantity}
                  </AppText>
                  <AppButton
                    testID="maximus-btn-test-id"
                    onPress={() => dosetMyQuantity(myQuantity + 1)}
                    title={"+"}
                    color={themeColors.yellowGold}
                    textColor={themeColors.TextColor}
                    fontSize={18}
                    fontWeigth={700}
                    style={styles.moinsBtn}
                    width="49%"
                  />
                </View>
              </View>
              <View style={{ marginLeft: 25, height: "18%" }}>
                <Text style={styles.descriptionText}>
                  {pizzaCompositionData(selectedPizza)}
                </Text>
              </View>
              <View style={styles.pizzaSelectSizePersonaliserView}>
                <Pressable style={styles.smallMediumLargebtn}>
                  <Pressable
                    testID="S-btn-test-id"
                    hitSlop={20}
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
                    hitSlop={20}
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
                    hitSlop={10}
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
                height: "25%",
                width: "100%",
                justifyContent: "flex-start",
                alignItems: "center",
                paddingHorizontal: 25,
                backgroundColor: "#FFF5E1",
                paddingTop: 20,
              }}
            >
              <View style={styles.priceView}>
                <Text style={styles.priceText}>{selectedPizza?.Price} DT</Text>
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
      )}
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "70%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "75%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
  },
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
    marginLeft: 20,
    height: "10%",
  },
  pizzaTitle: { fontSize: 16, fontWeight: "700" },
  ViewPizzaQuantity: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "30%",
  },

  plusBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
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
    width: 120,
    backgroundColor: "#FFF8EF",
    marginLeft: 20,
    borderRadius: 22,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 10,
    paddingRight: 10,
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
    marginRight: 25,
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
  },
  priceText: { fontWeight: "700", fontSize: 24 },
  commanderBtn: {
    height: 45,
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
    height: 28,
    width: 28,
    borderRadius: (10 * WINDOW_HEIGHT) / 500,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default DefaultPizzaCommande;
