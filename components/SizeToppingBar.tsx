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
import { totalPriceInHeader } from "../utils";

interface props {
  sellingType: string;
  state: string;
  setModalFavoriteHidden: (args: boolean) => void;
}

const SizeToppingBar = ({
  sellingType,
  state,
  setModalFavoriteHidden,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;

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
console.log(price);

  return (
    <View testID="container-test-id" style={styles.sizetoppingview}>
      <View
        style={{
          height: "85%",
          justifyContent: "flex-start",
          width: "100%",
          backgroundColor: "#FFF0D2",
          flexDirection: "row",
        }}
      >
        <View
          style={[
            state == "topping"
              ? { justifyContent: "space-evenly" }
              : { justifyContent: "flex-start" },
            {
              flex: 1.4,
              backgroundColor: "#FFF0D2",
              flexDirection: "row",
            },
          ]}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              height: 40,
              width: 40,
              backgroundColor: themeColors.yellowGold,
              marginLeft: 5,
              marginBottom: 5,
              borderRadius: 20,
              alignSelf: "flex-end",
              justifyContent: "center",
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
          {state == "topping" && (
            <Pressable
              style={{
                height: 40,
                width: 40,
                backgroundColor: themeColors.yellowGold,
                marginLeft: 5,
                marginBottom: 5,
                borderRadius: 20,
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
          )}
        </View>
        <View style={{ flex: 2 }}>
          <View
            style={{
              height: "50%",
              width: "100%",
              flexDirection: "row",
              paddingVertical: 5,
            }}
          >
            <View
              style={{ height: "100%", width: "60%", justifyContent: "center" }}
            >
              <AppText style={{ alignSelf: "flex-end" }}>Prix: { totalPriceInHeader(price)}</AppText>
            </View>
            <AppText
              fontSize={10}
              fontWeight={700}
              style={{ alignSelf: "flex-start" }}
            >
              DT
            </AppText>
          </View>
          <View
            style={{
              height: "50%",
              width: "100%",
              backgroundColor: "#FFF0D2",
              flexDirection: "row",
              justifyContent: "space-evenly",
            }}
          >
            <View
              style={{
                height: 25,
                width: 85,
                backgroundColor: "white",
                borderRadius: 20,
                justifyContent: "space-evenly",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <AppText fontWeight={400}>
                size : <AppText>{price[0]?.size.substring(0,1)}</AppText>
              </AppText>
              {state != "size" && (
                  <Icon name="check" size={16} color={themeColors.checkColor} />
                )}
            </View>
            <Pressable
              style={{
                height: 25,
                width: 85,
                backgroundColor: "white",
                borderRadius: 20,
                justifyContent: "space-evenly",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <AppText fontSize={12} fontWeight={700}>
                Topping
              </AppText>
              {state == "order" && (
                <Icon name="check" size={16} color={themeColors.checkColor} />
              )}
            </Pressable>
          </View>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: "#FFF0D2",
            justifyContent: "flex-end",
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
      {/* <View
        style={{
          height: "60%",
          width: "25%",
          alignSelf: "center",
          justifyContent: "center",
        }}
      >
        <Pressable
          style={{
            height: 40,
            width: 40,
            backgroundColor: "#E1F2EE",
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 20,
          }}
          onPress={() => resetStore()}
        >
          <View
            style={{
              height: "50%",
              width: "50%",
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              style={{
                height: "90%",
                width: "90%",
                resizeMode: "contain",
                alignSelf: "center",
              }}
              source={require("./../assets/reset.png")}
            />
          </View>
        </Pressable>
      </View>
      <View
        style={[
          { width: "75%", justifyContent: "space-evenly" },
          styles.sizetopping,
        ]}
      >
        <View style={{ display: "flex", flexDirection: "row" }}>
          <Text
            testID="size-text-click-test-id"
            style={styles.sizeText}
            onPress={() => {
              setState("size");
              navigation.navigate("PizzaSize");
            }}
          >
            Size
          </Text>
          {state !== "size" && (
            <Icon name="check" size={16} color={themeColors.checkColor} />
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
      </View> */}
    </View>
  );
};
const styles = StyleSheet.create({
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "12%",
    width: "100%",
  },

  sizetopping: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    width: "100%",
  },
  iconWrapper: {
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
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
