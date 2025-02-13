import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable, Modal } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import PizzaDetailImage from "./PizzaDetailImage";
import { NavigationContext } from "@react-navigation/native";
import {
  getFirstStringAfterFirstUnderscore,
  OnepizzaPriceCaluculate,
  OnepizzaZZPriceCaluculate,
  pizzaCompositionData,
  settings,
  totalPrice,
  totalPriceInHeader,
  totalPriceInHeaderNumber,
} from "../../utils";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import ModalNotification from "../modals/ModalNotification";
import MinusImg from "./../../assets/minus.svg";
import PlusImg from "./../../assets/plusIcon.svg";

import Pizza from "../../utils/interfaces/Pizza";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import MediumDetail from "../cards/MediumDetail";
interface props {
  setModalHidden?: (args: boolean) => void;
  myQuantity?: number;
  dosetMyQuantity?: (args: number) => void;
  setPizzaSize?: (args: string) => void;
  pizzaSize?: string;
  modalhidden?: boolean;
  selectedPizza?: any;
  setSelectedPizza?: (args: Pizza) => void;
  isFavorite?: any;
  setModelHiddenAddress?: any;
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
  isFavorite,
  setModelHiddenAddress,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;
  const [animation, setAnimation] = useState(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [largePizza, setLargePizza] = useState<any>(null);
  const [smallPizza, setSmallPizza] = useState<any>(null);
  const [mediumPizza, setMediumPizza] = useState<any>(null);

  const startAnimation = () => {
    setAnimation(true);
    setTimeout(() => {
      setAnimation(false);
      dosetMyQuantity(1);
      setPizzaSize("Medium");

      setModalHidden(false);
    }, 0);
  };

  const custum = () => {

    if (typeof selectedP == "object") {
      try {
        store.dispatch({
          type: "basketSlice/delete",
        });
      } catch (error) {
        console.log("error redux store ", error);
      }

      try {
        store.dispatch({
          type: "basketSlice/add",
          payload: { selectedPizza: selectedPizza },
        });
        setModelHiddenAddress(false);
        setModalHidden(false);
        setQuantityAct(selectedPizza?.id, 1);
        setQuantities();
        navigation.navigate("PizzaTopping");
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };
  const setQuantities = () => {
    try {
      store.dispatch({
        type: "favoriteSlice/setAllQuantitiesToOne",
        payload: {},
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };
  const doAddOrder = () => {
    if (isFavorite) {
      const objCopy = { ...selectedP };
      objCopy.name =
      selectedP?.type == "Pizza" ? "Pizza" + " " + getFirstStringAfterFirstUnderscore(objCopy.name) + " " : ""  + " " + getFirstStringAfterFirstUnderscore(objCopy.name) + " ";
      try {
        store.dispatch({
          type: "orderSlice/add",
          payload: { pizza: [objCopy] },
        });
        setModalHidden(false);

        startAnimation();
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      }
    } else {
      const objCopy = { ...selectedPizza };
      objCopy.quantity = myQuantity;
      objCopy.name =
      selectedPizza?.type == "Pizza" ? "Pizza" + " " + getFirstStringAfterFirstUnderscore(objCopy.name) + " " : ""  + " " + getFirstStringAfterFirstUnderscore(objCopy.name) + " ";

      try {
        store.dispatch({
          type: "orderSlice/add",
          payload: { pizza: [objCopy] },
        });
        minusQuantity(selectedPizza?.id, 1);

        setModalHidden(false);

        startAnimation();
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      }
    }
  };

  const doGetSmallType = () => {
    setPizzaSize("Small");

    const objCopy = { ...smallPizza };
    objCopy.quantity = 1;

    setSelectedPizza(objCopy);
  };
  const doGetMediumType = () => {
    setPizzaSize("Medium");

    const objCopy = { ...mediumPizza };
    objCopy.quantity = 1;

    setSelectedPizza(objCopy);
  };
  const doGetLargeType = () => {
    setPizzaSize("Large");
    const objCopy = { ...largePizza };
    objCopy.quantity = 1;

    setSelectedPizza(objCopy);
  };
  /************************************************* */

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
  const selectedP = useSelector((state: Storage) =>
    state?.entities?.favoriteSlice?.product?.filter(
      (prod: any) => prod?.id === selectedPizza?.id
    )
  )[0];

  const plusQuantity = (id, currentQuantity) => {
    try {
      const newQuantity = currentQuantity + 1;
      store.dispatch({
        type: "favoriteSlice/setQuantity",
        payload: { id, quantity: newQuantity },
      });
    } catch (error) {
      console.log(error);
    }
  };

  const minusQuantity = (id, currentQuantity) => {
    try {
      if (currentQuantity > 1) {
        const newQuantity = currentQuantity - 1;
        store.dispatch({
          type: "favoriteSlice/setQuantity",
          payload: { id, quantity: newQuantity },
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  const setQuantityAct = (id, currentQuantity) => {
    console.log("id ", id, "currentQuantity", currentQuantity);

    try {
      const newQuantity = 1;
      store.dispatch({
        type: "favoriteSlice/setQuantity",
        payload: { id, quantity: newQuantity },
      });
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    setPizzaSize("Medium");
    // doGetPizzasByName();
    return () => {
      dosetMyQuantity(1);
      setPizzaSize("Medium");
    };
  }, [modalhidden]);
  console.log("selectedP" , selectedP);
  

  return (
    <Modal
      visible={modalhidden}
      transparent={true}
      animationType="fade"
      testID="ModalPicker"
    >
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
                    { selectedPizza?.type == "Pizza" ? 'Pizza' : ""} {" "}
                    {isFavorite
                      ? selectedP?.description
                      : selectedPizza?.name?.substring(4)}
                  </AppText>
                </View>
                <View style={{ justifyContent: "center", flex: 0.5 }}>
                  <Pressable
                    style={styles.closebtn}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    onPress={() => {
                      setModalHidden(false);
                      setPizzaSize("Medium");
                      dosetMyQuantity(1);
                    }}
                  >
                    <Icon name="close" size={22} />
                  </Pressable>
                </View>
              </View>
              <View style={styles.defaultpizzawrapper}>
                <PizzaDetailImage
                  selectedPizza={selectedPizza}
                  isFavorite={isFavorite}
                />
              </View>
              <View style={styles.pizzaDetails}>
                <AppText
                  fontSize={16}
                  fontWeight={600}
                  style={{ marginLeft: 5, alignSelf: "center" }}
                >
                  Quantité
                </AppText>
                {isFavorite ? (
                  <></>
                ) : (

                <View style={styles.ViewPizzaQuantity}>
                  <Pressable>
                    <MinusImg
                      disabled={myQuantity == 1 ? true : false}
                      onPress={
                        isFavorite
                          ? () =>
                              minusQuantity(selectedP.id, selectedP.quantity)
                          : () => dosetMyQuantity(myQuantity - 1)
                      }
                    />
                  </Pressable>

                  <AppText
                    fontSize={18}
                    fontWeight={600}
                    style={{ width: "50%", textAlign: "center" }}
                  >
                    {isFavorite ? selectedP?.quantity : myQuantity}
                  </AppText>

                  <PlusImg
                    onPress={
                      isFavorite
                        ? () => plusQuantity(selectedP.id, selectedP.quantity)
                        : () => dosetMyQuantity(myQuantity + 1)
                    }
                  />
                </View>
                )}
              </View>
              <View style={{ marginLeft: 5, height: "auto", minHeight: "18%" }}>
                <AppText
                  fontWeight={400}
                  fontSize={14}
                  style={styles.descriptionText}
                >
                  {pizzaCompositionData(selectedPizza)}
                </AppText>
              </View>
              <View style={styles.pizzaSelectSizePersonaliserView}>
                {!settings.pizzasLargeAndSmall ? (
                  <View style={styles.otherSizes}>
                    <MediumDetail />
                  </View>
                ) : (
                  <Pressable style={styles.smallMediumLargebtn}>
                    <Pressable
                      disabled={true}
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
                        styles.baseBtn,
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
                        styles.baseBtn,
                      ]}
                    >
                      <Text style={styles.smlText}>M</Text>
                    </Pressable>
                    <Pressable
                      disabled={true}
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
                        styles.baseBtn,
                      ]}
                    >
                      <Text style={styles.smlText}>L</Text>
                    </Pressable>
                  </Pressable>
                )}

                <Pressable
                  style={styles.personaliserBtn}
                  onPress={isFavorite ? custum : personaliserAction}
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
            <View style={styles.addToBasketBtnContainer}>
              <View style={styles.addToBasketBtnWrapper}>
                <View style={styles.priceView}>
                  <View
                    style={{ flexDirection: "row", justifyContent: "flex-end" }}
                  >
                    {isFavorite ? (
                      <View
                        style={{
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <AppText fontSize={24} fontWeight={600}>
                          {OnepizzaZZPriceCaluculate(selectedPizza)}
                        </AppText>
                      </View>
                    ) : (
                      <View
                        style={{
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <AppText fontSize={24} fontWeight={600}>
                          {selectedPizza?.Price?.toFixed(3).split(".")[0]}
                          <AppText fontSize={16} fontWeight={400}>
                            ,
                            {selectedPizza?.Price?.toFixed(3)
                              .split(".")[1]
                              .substring(0, 3)}{" "}
                          </AppText>
                        </AppText>
                      </View>
                    )}
                  </View>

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
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "auto",
    minHeight: "55%",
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
    borderColor: themeColors.secondaryColor,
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
  addToBasketBtnWrapper: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: themeColors.personaliserColor,
    paddingVertical: 20,
    bottom: 0,
  },
  addToBasketBtnContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    bottom: 0,
  },
  baseBtn: {
    height: 34,
    width: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 30,
  },
  otherSizes: {
    width: "60%",
  },
});
export default DefaultPizzaCommande;
