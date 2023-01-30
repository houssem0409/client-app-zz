import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Pressable,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";

import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import PizzaComposition from "../components/PizzaCards/PizzaComposition";
import IngrediantsComposition from "../components/ListIngredients/IngrediantsComposition";
import DefaultPizza from "../components/PizzaCards/DefaultPizza";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import Footer from "../components/footer/Footer";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

export const PizzaOrderScreen = () => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [myQuantity, setMyQuantity] = useState(1);
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <View style={{ height: "90%" }}>
          <View style={styles.header}>
            <HomeHeader testId="Header" props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead
              testId="Head"
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>
          <View style={styles.sizetoppingview}>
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
          <View style={styles.ingrediantComposition}>
            <IngrediantsComposition />
          </View>
          <View style={styles.pizzaWrapper}>
            <PizzaComposition />
          </View>

          <View style={styles.editsavebtn}>
            <AppButton
              onPress={() => navigation.navigate("PizzaTopping")}
              title={"Modifier"}
              textColor={themeColors.TextColor}
              fontSize={12}
              fontWeigth={700}
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.secondaryColor }
                  : { backgroundColor: themeColors.secondaryViolet },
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
                  ? { backgroundColor: themeColors.secondaryColor }
                  : { backgroundColor: themeColors.secondaryViolet },
                styles.btnsauvgarder,
              ]}
              width="49%"
            />
          </View>
          <View style={styles.addToBasket}>
            <View style={styles.basketWrapper}>
              <View style={styles.number}>
                <AppButton
                  onPress={() => {
                    const newQuantity = myQuantity - 1;
                    setMyQuantity(newQuantity);
                  }}
                  title={"-"}
                  color={themeColors.primaryGray}
                  textColor={themeColors.TextColor}
                  fontSize={18}
                  fontWeigth={700}
                  style={[
                    sellingType == "delivery"
                      ? { backgroundColor: themeColors.primaryColor }
                      : { backgroundColor: themeColors.primaryViolet },
                    styles.moinsBtn,
                  ]}
                  width="49%"
                />
                <AppText fontSize={18} fontWeight={700}>
                  {myQuantity}
                </AppText>
                <AppButton
                  onPress={() => {
                    const newQuantity = myQuantity + 1;
                    setMyQuantity(newQuantity);
                  }}
                  title={"+"}
                  color={themeColors.primaryColor}
                  textColor={themeColors.TextColor}
                  fontSize={18}
                  fontWeigth={700}
                  style={[
                    sellingType == "delivery"
                      ? { backgroundColor: themeColors.primaryColor }
                      : { backgroundColor: themeColors.primaryViolet },
                    styles.moinsBtn,
                  ]}
                  width="49%"
                />
              </View>
              <AppButton
                title={"Ajouter à mon panier"}
                color={themeColors.primaryColor}
                textColor={themeColors.TextColor}
                fontSize={20}
                fontWeigth={700}
                style={[
                  sellingType == "delivery"
                    ? { backgroundColor: themeColors.primaryColor }
                    : { backgroundColor: themeColors.primaryViolet },
                  styles.addToBasketBtn,
                ]}
                width="49%"
              />
            </View>
          </View>
        </View>
        <View style={{ height: "10%" }}>
          <Footer setSelectedTab={setSelectedTab} />
        </View>
      </View>
      <View>
        <Modal
          visible={modalsavehidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <View
              style={{
                height: "70%",
                width: "90%",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "50%",
                alignSelf: "center",
                marginBottom: "20%",
              }}
            >
              <View
                style={{
                  height: 248,
                  width: 339,
                  backgroundColor: "#FFFFFF",
                  marginBottom: "70%",
                  borderRadius: 6,
                  justifyContent: "space-evenly",
                }}
              >
                <Pressable
                  style={{
                    alignSelf: "flex-end",
                    height: 15,
                    width: 15,
                    justifyContent: "flex-start",
                  }}
                  onPress={() => setModalSaveHidden(false)}
                >
                  <IconAnt name="close" />
                </Pressable>

                <Text
                  style={{
                    alignSelf: "center",
                    fontSize: 16,
                    fontWeight: "400",
                  }}
                >
                  SauveGarder
                </Text>
                <TextInput
                  placeholder=""
                  style={{
                    height: 48,
                    width: 294,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "#707070",
                    alignSelf: "center",
                  }}
                />
                <Pressable
                  style={[
                    sellingType == "delivery"
                      ? { backgroundColor: themeColors.primaryColor }
                      : { backgroundColor: themeColors.primaryViolet },
                    {
                      width: 295,
                      height: 48,
                      borderRadius: 6,
                      alignSelf: "center",
                      justifyContent: "center",
                    },
                  ]}
                >
                  <Text
                    style={{
                      alignSelf: "center",
                      fontSize: 20,
                      fontWeight: "700",
                      lineHeight: 24,
                    }}
                  >
                    Confirmer
                  </Text>
                </Pressable>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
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
    height: 33,
    width: 106,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.secondaryColor,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
  },
  btnsauvgarder: {
    height: 33,
    width: 215,
    borderRadius: 24,
    borderWidth: 0.6,
    borderColor: themeColors.secondaryColor,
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
  addToBasketBtn: {
    height: 50,
    width: 263,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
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
    height: 40,
    width: "70%",
    justifyContent: "center",
    backgroundColor: themeColors.primaryColor,
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
  },
  moinsBtn: {
    height: 22,
    width: 22,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  ingrediantComposition: {
    width: "100%",
    height: "15%",
    justifyContent: "flex-end",
  },
  pizzaWrapper: {
    width: "100%",
    height: "20%",
    justifyContent: "flex-end",
  },
});
