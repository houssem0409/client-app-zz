import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Pressable,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import ModalFavorite from "../components/modals/ModalFavorite";
// import SVGImg from "./../assets/pizza.svg";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import Footer from "../components/footer/Footer";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export const PizzaSizeScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [composition, setComposition] = useState([]);
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  const handlePizzaSize = (value: any) => {
    setPizzaPriceSize(value);
  };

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
          <>
            <View style={styles.sizetoppingview}>
              <View style={{ height: "100%", width: "25%" }}></View>
              <View
                style={[
                  { width: "75%", justifyContent: "space-evenly" },
                  styles.sizetopping,
                ]}
              >
                <View style={{ display: "flex", flexDirection: "row" }}>
                  <Text
                    style={styles.sizeText}
                    onPress={() => setState("size")}
                  >
                    Size
                  </Text>
                  {state !== "size" && (
                    <Icon
                      name="check"
                      size={16}
                      color={themeColors.checkColor}
                    />
                  )}
                </View>
                <Text
                  style={[
                    state == "Topping"
                      ? {
                          color: "black",
                          fontSize: 12,
                          lineHeight: 18,
                          fontWeight: "700",
                        }
                      : { color: "#C1C1C1", fontWeight: "400" },
                    styles.toppingText,
                  ]}
                >
                  Topping
                </Text>
                <Pressable
                  style={[
                    sellingType == "delivery"
                      ? { backgroundColor: themeColors.primaryColor }
                      : { backgroundColor: themeColors.primaryViolet },
                    styles.iconWrapper,
                  ]}
                  onPress={() => setModalFavoriteHidden(true)}
                >
                  <Icon name="star" size={30} color="white" />
                </Pressable>
              </View>
            </View>
            <View style={styles.viewImage}>
              <Image
                style={
                  pizzaPriceSize.size == 20
                    ? { height: "74%", width: "70%" }
                    : pizzaPriceSize.size == 30
                    ? { height: "83%", width: "80%" }
                    : pizzaPriceSize.size == 42 && {
                        height: "98%",
                        width: "95%",
                      }
                }
                source={require("./../assets/pizza-model.png")}
              />
            </View>

            <View style={styles.sizebtnView}>
              <View style={styles.sizesView}>
                <Pressable
                  style={[
                    sellingType == "delivery" ? 
                    pizzaPriceSize.size == 20
                      ? {
                          backgroundColor: themeColors.primaryColor,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor } : 
                      pizzaPriceSize.size == 20 
                      ? {
                          backgroundColor: themeColors.primaryViolet,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btnSize,
                  ]}
                  onPress={() => handlePizzaSize({ size: 20, price: 4 })}
                >
                  <Text style={styles.textSize}>20 cm</Text>
                  <Text style={styles.textcm}>4 DT</Text>
                </Pressable>
                <Pressable
                  style={[
                    sellingType == "delivery" ? 
                    pizzaPriceSize.size == 30
                      ? {
                          backgroundColor: themeColors.primaryColor,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor } : 
                      pizzaPriceSize.size == 30
                      ? {
                          backgroundColor: themeColors.primaryViolet,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btnSize,
                  ]}
                  onPress={(e) => handlePizzaSize({ size: 30, price: 6 })}
                >
                  <Text style={styles.textSize}>30 cm</Text>
                  <Text style={styles.textcm}>6 DT</Text>
                </Pressable>
                <Pressable
                  style={[
                    sellingType == "delivery" ? 
                    pizzaPriceSize.size == 42 
                      ? {
                          backgroundColor: themeColors.primaryColor,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor } : 
                      pizzaPriceSize.size == 42 
                      ? {
                          backgroundColor: themeColors.primaryViolet,
                          borderWidth: 1,
                        }
                      : { backgroundColor: themeColors.unSelectedSizeColor },
                    styles.btnSize,
                  ]}
                  onPress={(e) => handlePizzaSize({ size: 42, price: 8 })}
                >
                  <Text style={styles.textSize}>42 cm</Text>
                  <Text style={styles.textcm}>8 DT</Text>
                </Pressable>
              </View>
            </View>

            <AppButton
              onPress={() => navigation.navigate("PizzaTopping")}
              title={"start"}
              textColor={themeColors.TextColor}
              fontSize={20}
              fontWeigth={700}
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.primaryColor }
                  : { backgroundColor: themeColors.primaryViolet },
                styles.startBtn,
              ]}
              width="49%"
            />
          </>
        </View>
        <View style={{ height: "10%" }}>
        <Footer setSelectedTab={setSelectedTab}/>
        </View>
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
      <View>
        <Modal
          visible={modalFavoriteHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <ModalFavorite
              setModelHiddenAddress={setModalFavoriteHidden}
              modelHiddenAddress={modalFavoriteHidden}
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
  sizebtnView: {
    height: "20%",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "flex-end",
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
    height: 40,
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
    alignItems: "center",
  },
});
