import { Pressable, Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";

interface CPriceSize {
  size: string;
  price: number;
}

interface props {
  sellingType: string;
  pizzaPriceSize: CPriceSize;
  handlePizzaSize: (args: CPriceSize) => void;
}

const SizeButtons = ({
  sellingType,
  handlePizzaSize,
  pizzaPriceSize,
}: props) => {
  const pizzaArray = useSelector(
    (state: any) => state.entities.basketSlice.product
  );
  return (
    <View testID="container-test-id" style={styles.sizesView}>
      <Pressable
        testID="btn-pizza-size-20-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize.size == "Small"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor }
            : pizzaPriceSize.size == "Small"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : { backgroundColor: themeColors.unSelectedSizeColor },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Small", price: 4 })}
      >
        <Text style={styles.textSize}>20 cm</Text>
        <Text style={styles.textcm}>4 DT</Text>
      </Pressable>
      <Pressable
        testID="btn-pizza-size-30-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize.size == "Medium"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor }
            : pizzaPriceSize.size == "Medium"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : { backgroundColor: themeColors.unSelectedSizeColor },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Medium", price: 6 })}
      >
        <Text style={styles.textSize}>30 cm</Text>
        <Text style={styles.textcm}>6 DT</Text>
      </Pressable>
      <Pressable
        testID="btn-pizza-size-40-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize.size == "Large"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor }
            : pizzaPriceSize.size == "Large"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : { backgroundColor: themeColors.unSelectedSizeColor },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Large", price: 8 })}
      >
        <Text style={styles.textSize}>42 cm</Text>
        <Text style={styles.textcm}>8 DT</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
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
});
export default SizeButtons;
