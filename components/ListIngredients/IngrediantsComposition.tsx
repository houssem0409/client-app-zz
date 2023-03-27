import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { useIsFocused } from "@react-navigation/native";

import { themeColors } from "../../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import { FlatListExtra } from "flatlist-extra";
import Topping from "../../utils/interfaces/Topping";
const ITEM_WIDTH = 100;
const ITEM_HEIGHT = 50;
const ROW_HEIGHT = ITEM_HEIGHT + 10; // add some extra space for margin

const renderItem = ({ item }) => (
  <View
    style={{
      width: ITEM_WIDTH,
      height: ITEM_HEIGHT,
      margin: 5,
      backgroundColor: "#eee",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text>{item.name}</Text>
  </View>
);
const IngrediantsComposition = () => {
  const { setSellingType, sellingType } = React.useContext(
    TodoContext
  ) as TodoContextType;

  const [toppings, setToppings] = useState<Topping[]>([]);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const isFocused = useIsFocused();

  useEffect(() => {
    if (state.length > 0) {
      setToppings(state[0].toppings);
    }
  }, [isFocused]);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        width: ITEM_WIDTH,
        height: ITEM_HEIGHT,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Item item={item} />
    </View>
  );

  const Item = ({ item }: any) => {
    return (
      <View
        style={{
          height: 30,
          backgroundColor:
            sellingType == "delivery"
              ? themeColors.primaryColor
              : themeColors.ingrediantCompositionColor,
          justifyContent: "center",
          borderRadius: 24,
          alignItems: "center",
          padding: 5,
          margin: 5,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "700",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          {item?.quantity} X {item?.toppingName}{" "}
        </Text>
      </View>
    );
  };
  return (
    <View
      style={{
        width: "70%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
      }}
    >
      {/* <FlatList
        showsVerticalScrollIndicator={false}
        data={toppings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={{ flex: 1, justifyContent: "center" }}
      /> */}
      <FlatList
        showsHorizontalScrollIndicator={false}
        data={toppings}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 5 }}
      />
      <View style={{ height: ROW_HEIGHT }}></View>
      <FlatList
        data={toppings.slice(6)}
        horizontal={true}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 5 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
  },
  ingrediantComposition: {
    width: "100%",
    height: "15%",
    justifyContent: "flex-end",
  },
});
export default IngrediantsComposition;
