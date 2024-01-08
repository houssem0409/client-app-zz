import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { useIsFocused } from "@react-navigation/native";

import { themeColors } from "../../utils/Theme/Colors";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import Topping from "../../utils/interfaces/Topping";

interface CTopping {
  item: {
    id: string;
    portion: string;
    price: number;
    quantity: number;
    toppingName: string;
    type: string;
  };
}
const Id = () => {
  var S4 = () => {
    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
  };
  return (
    S4() +
    S4() +
    "-" +
    S4() +
    "-" +
    S4() +
    "-" +
    S4() +
    "-" +
    S4() +
    S4() +
    S4()
  );
};

const IngrediantsComposition = () => {
  const { sellingType } = React.useContext(AppContext) as AppContextType;
  const [toppings, setToppings] = useState<Topping[]>([]);
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );
  const isFocused = useIsFocused();

  useEffect(() => {
    if (state.length > 0) {
      setToppings(state[0].toppings);
    }
  }, [isFocused]);
  const separatedData = [];
  let rowData = [];
  for (let i = 0; i < toppings.length; i++) {
    if (i % 2 === 0 && i !== 0) {
      separatedData.push(rowData);
      rowData = [];
    }
    rowData.push(toppings[i]);
  }
  separatedData.push(rowData);
  const Item = ({ item }: CTopping) => {
    return (
      <View
        style={[
          {
            backgroundColor:
              sellingType == "delivery"
                ? themeColors.primaryColor
                : themeColors.ingrediantCompositionColor,
          },
          styles.ItemContainer,
        ]}
      >
        <Text style={styles.itemText}>
          {item?.quantity} X {item?.toppingName}{" "}
        </Text>
      </View>
    );
  };
  
  const renderRowItem = ({ item }) => (
    <View style={[styles.item]}>
      <Item item={item} />
    </View>
  );

  const renderRow = ({ item }) => (
    <View style={styles.row}>
      <FlatList
        data={item}
        horizontal
        renderItem={renderRowItem}
        keyExtractor={(index) => index.toString() + Math.random()}
      />
    </View>
  );

  return (
    <View style={styles.ingrediantComposition}>
      {toppings.length > 6 ? (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={separatedData}
          horizontal
          renderItem={renderRow}
          keyExtractor={(index) => index.toString() + Math.random()}
          contentContainerStyle={{
            justifyContent: "flex-start",
            alignItems: "flex-start",
          }}
        />
      ) : (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={toppings}
          horizontal
          renderItem={renderRowItem}
          keyExtractor={(index) => index.toString() + Math.random()}
          contentContainerStyle={{
            justifyContent: "flex-start",
            alignItems: "flex-start",
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  ingrediantComposition: {
    width: "100%",
    justifyContent: "flex-end",
    paddingHorizontal: 10,
  },
  item: {
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  ItemContainer: {
    justifyContent: "center",
    borderRadius: 24,
    alignItems: "center",
    padding: 5,
    margin: 5,
    minWidth: 120,
  },
  itemText: {
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
    justifyContent: "center",
  },
});

export default IngrediantsComposition;
