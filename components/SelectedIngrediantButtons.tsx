import { Pressable, Text, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

const SelectedIngrediantButtons = ({
  sellingType,
  setIngrediantType,
  ingrediantType,
}: any) => {
  return (
    <View testID="container-test-id" style={styles.pressablesContainer}>
      <Pressable
      testID="setLegume-btn-test-id"
        style={
          ingrediantType == "légumes"
            ? {
                height: 40,
                width: 100,
                backgroundColor:
                  sellingType == "delivery"
                    ? themeColors.secondaryColor
                    : themeColors.secondaryViolet,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
                borderColor: "black",
                borderWidth: 2,
              }
            : {
                height: 40,
                width: 100,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
              }
        }
        onPress={() => setIngrediantType("légumes")}
      >
        <Text style={styles.pressableText}>Légumes</Text>
      </Pressable>
      <Pressable
      testID="setViande-btn-test-id"
        style={
          ingrediantType == "viande"
            ? {
                height: 40,
                width: 100,
                backgroundColor:
                  sellingType == "delivery"
                    ? themeColors.secondaryColor
                    : themeColors.secondaryViolet,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
                borderColor: "black",
                borderWidth: 2,
              }
            : {
                height: 40,
                width: 100,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
              }
        }
        onPress={() => setIngrediantType("viande")}
      >
        <Text style={styles.pressableText}>Viande</Text>
      </Pressable>
      <Pressable
      testID="setCheese-btn-test-id"
        style={
          ingrediantType == "fromage"
            ? {
                height: 40,
                width: 100,
                backgroundColor:
                  sellingType == "delivery"
                    ? themeColors.secondaryColor
                    : themeColors.secondaryViolet,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
                borderColor: "black",
                borderWidth: 2,
              }
            : {
                height: 40,
                width: 100,
                alignSelf: "flex-start",
                justifyContent: "center",
                borderRadius: 6,
              }
        }
        onPress={() => setIngrediantType("fromage")}
      >
        <Text style={styles.pressableText}>Fromage</Text>
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
  pressablesContainer: {
    display: "flex",
    flexDirection: "row",
    height: 100,
    width: "90%",
    justifyContent: "space-around",
    alignItems: "center",
    alignContent: "center",
  },
  pressableText: {
    alignSelf: "center",
    justifyContent: "center",
  },
});

export default SelectedIngrediantButtons;
