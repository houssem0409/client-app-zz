import { Pressable, Text, View, StyleSheet, Image } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconBack from "react-native-vector-icons/Ionicons";
import ReToppingIcon from "react-native-vector-icons/Feather";
import CloseIcon from "react-native-vector-icons/AntDesign";

import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import AppText from "./Buttons/AppText";
import { totalPriceInHeader, totalPriceInHeaderNumber } from "../utils";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

interface props {
  sellingType: string;
  state: string;
  setModalFavoriteHidden: (args: boolean) => void;
  screenName: string;
}

const SizeToppingBar = ({
  sellingType,
  state,
  setModalFavoriteHidden,
  screenName,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;

  const goBackNav = () => {
    console.log("tesss");

    if (screenName == "PizzaOrder") {
      navigation.navigate("RootPizzaCycle", { screen: "PizzaTopping" });
    } else if (screenName == "PizzaTopping") {
      navigation.navigate("RootPizzaCycle", { screen: "PizzaSize" });
    } else if (screenName == "PizzaSize") {
      navigation.navigate("RootPizzaCycle", { screen: "Home" });
    } else {
      null;
    }
  };
  function convertToShortNumber(num: number): string {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000).toFixed(1) + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000).toFixed(1) + "b";
    } else {
      return num.toString();
    }
  }

  const resetStore = () => {
    try {
      store.dispatch({
        type: "basketSlice/reset",
        payload: { selectedPiza: {} },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };
  const price = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  console.log("partse number", "+", totalPriceInHeaderNumber(price), "+");
  console.log("price", price);

  return (
    <View testID="container-test-id" style={styles.sizetoppingview}>
      <View
        style={{
          width: "100%",
          paddingHorizontal: "2%",
          backgroundColor: "white",
          height: "100%",
        }}
      >
        <View
          style={{ width: "100%", paddingTop: 5, justifyContent: "center" }}
        >
          <View
            style={{
              width: "100%",
              flexDirection: "row",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
              }}
            >
            
              <AppText fontSize={16} fontWeight={600}>
                {totalPriceInHeader(price).split(".")[0]}
                <AppText fontSize={12} fontWeight={500}>
                  ,{totalPriceInHeader(price).split(".")[1].substring(0, 3)}{" "}
                </AppText>
              </AppText>
            </View>
            <AppText
              fontSize={10}
              fontWeight={700}
              style={{ alignSelf: "flex-start" }}
            >
              DT
            </AppText>
          </View>
        </View>

        <View
          style={{
            width: "100%",
            flexDirection: "row",
            paddingBottom: 5,
          }}
        >
          <View style={{ flex: 1 }}>
            <View>
              <Pressable
                onPress={goBackNav}
                style={{
                  height: WINDOW_HEIGHT * 0.06,
                  width: WINDOW_HEIGHT * 0.06,
                  backgroundColor: themeColors.yellowGold,
                  borderRadius: 500,
                  alignSelf: "flex-start",
                  justifyContent: "center",
                  marginLeft: 5,
                }}
              >
                {state == "topping" || state == "order" ? (
                  <IconBack
                    name="chevron-back"
                    size={20}
                    style={{ alignSelf: "center" }}
                  />
                ) : (
                  <CloseIcon
                    name="close"
                    size={20}
                    style={{ alignSelf: "center" }}
                  />
                )}
              </Pressable>
              {/* {state == "topping" ? (
                <Pressable
                  style={{
                    height: WINDOW_HEIGHT * 0.06,
                    width: WINDOW_HEIGHT * 0.06,
                    backgroundColor: themeColors.yellowGold,
                    borderRadius: 500,
                    alignSelf: "flex-end",
                    justifyContent: "center",
                  }}
                  onPress={() => resetStore()}
                >
                  <ReToppingIcon
                    name="rotate-ccw"
                    size={20}
                    style={{ alignSelf: "center" }}
                  />
                </Pressable>
              ) : (
                <View
                  style={{
                    height: WINDOW_HEIGHT * 0.06,
                    width: WINDOW_HEIGHT * 0.06,
                    marginBottom: 5,
                    borderRadius: 20,
                    alignSelf: "flex-end",
                    justifyContent: "center",
                  }}
                ></View>
              )} */}
            </View>
          </View>
          <View
            style={{
              flex: 2,
              backgroundColor: "white",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-evenly",
              }}
            >
              <Pressable
                style={[
                  state == "size"
                    ? {
                        borderWidth: 1,
                        borderColor: "#159B7B",
                        paddingHorizontal: 5,
                      }
                    : {},
                  {
                    height: WINDOW_HEIGHT * 0.047,
                    backgroundColor: "white",
                    borderRadius: 20,
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    flexDirection: "row",
                    padding: 5,
                    paddingHorizontal: 10,
                  },
                ]}
                onPress={() => {
                  state != "size"
                    ? navigation.navigate("RootPizzaCycle", {
                        screen: "PizzaSize",
                      })
                    : null;
                }}
              >
                <AppText fontWeight={state == "size" ? 500 : 300} fontSize={14}>
                  Taille : <AppText>{price[0]?.size.substring(0, 1)}</AppText>
                </AppText>
                {state != "size" && (
                  <Icon name="check" size={16} color={themeColors.checkColor} />
                )}
              </Pressable>
              <Pressable
                style={[
                  state == "topping"
                    ? { borderWidth: 1, borderColor: "#159B7B" }
                    : {},
                  {
                    height: WINDOW_HEIGHT * 0.047,
                    backgroundColor: "white",
                    borderRadius: 20,
                    justifyContent: "space-evenly",
                    alignItems: "center",
                    flexDirection: "row",
                    padding: 5,
                    paddingHorizontal: 10,
                  },
                ]}
                onPress={() => {
                  state == "order"
                    ? navigation.navigate("RootPizzaCycle", {
                        screen: "PizzaTopping",
                      })
                    : null;
                }}
              >
                <AppText fontSize={14} fontWeight={500}>
                  Topping
                </AppText>
                {state == "order" && (
                  <Icon
                    name="check"
                    size={16}
                    color={themeColors.checkColor}
                    style={{
                      alignSelf: "center",
                      justifyContent: "center",
                      marginLeft: 5,
                    }}
                  />
                )}
              </Pressable>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              backgroundColor: "white",
              justifyContent: "center",
            }}
          >
            <Pressable
              testID="btn-close-modal-test-id"
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.yellowGold }
                  : { backgroundColor: themeColors.yellowGold },
                styles.iconWrapper,
              ]}
              onPress={() => setModalFavoriteHidden(true)}
            >
              <Icon name="star" size={22} color="white" />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",

    width: "100%",
    paddingBottom: 5,
  },

  sizetopping: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
  iconWrapper: {
    height: WINDOW_HEIGHT * 0.06,
    width: WINDOW_HEIGHT * 0.06,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 500,
    alignSelf: "flex-end",
    marginRight: 7,
    marginBottom: 5,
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
});
export default SizeToppingBar;
