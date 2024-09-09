import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import React from "react";

interface props {
  sellingType: string;
  setIngrediantType: (args: string) => void;
  ingrediantType: string;
}

const SelectedIngrediantButtons = ({
  sellingType,
  setIngrediantType,
  ingrediantType,
}: props) => {
  return (
    <View testID="container-test-id" style={styles.pressablesContainer}>
       <Pressable
        testID="setCheese-btn-test-id"
        style={[
          styles.pressableButton,
          ingrediantType == "fromage" && styles.selectedButton,
        ]}
        onPress={() => setIngrediantType("fromage")}
      >
        <Text style={styles.pressableText}>Fromage</Text>
      </Pressable>
     
      <Pressable
        testID="setViande-btn-test-id"
        style={[
          styles.pressableButton,
          ingrediantType == "viande" && styles.selectedButton,
        ]}
        onPress={() => setIngrediantType("viande")}
      >
        <Text style={styles.pressableText}>Viande</Text>
      </Pressable>
      <Pressable
        testID="setLegume-btn-test-id"
        style={[
          styles.pressableButton,
          ingrediantType == "légumes" && styles.selectedButton,
        ]}
        onPress={() => setIngrediantType("légumes")}
      >
        <Text style={styles.pressableText}>Légumes</Text>
      </Pressable>
     
    </View>
  );
};

const styles = StyleSheet.create({
  pressablesContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    alignContent: "center",
  },
  pressableButton: {
    height: WINDOW_HEIGHT * 0.05,
    width: 100,
    alignSelf: "flex-end",
    justifyContent: "center",
    borderRadius: 6,
  },
  selectedButton: {
    backgroundColor: themeColors.yellowGold,
    borderColor: "black",
  },
  pressableText: {
    alignSelf: "center",
    justifyContent: "center",
  },
});

export default SelectedIngrediantButtons;
