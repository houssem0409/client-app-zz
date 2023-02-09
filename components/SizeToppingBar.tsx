import { Pressable, Text, View, StyleSheet, Image } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import React from "react";
import { NavigationContext } from "@react-navigation/native";

const SizeToppingBar = ({
  sellingType,
  setState,
  state,
  setModalFavoriteHidden,
}: any) => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View testID="container-test-id" style={styles.sizetoppingview}>
      <View
        style={{
          height: "60%",
          width: "25%",
          alignSelf: "center",
          justifyContent: "center",
        }}
      >
        <View
          style={{
            height: 40,
            width: 40,
            backgroundColor: "#E1F2EE",
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 20,
          }}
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
        </View>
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
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "85%",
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
