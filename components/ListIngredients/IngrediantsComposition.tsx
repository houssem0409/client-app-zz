import React, { useEffect, useState  } from "react";
import { Text, StyleSheet, View, FlatList } from "react-native";
import { useSelector } from "react-redux";
import { useIsFocused } from '@react-navigation/native';

import { themeColors } from "../../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import { FlatListExtra } from "flatlist-extra";

const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "pouple",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "permijano",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "poivre",
  },
  {
    id: "58694a0f-3da1-471f-bd96-554545457",
    title: "scalope",
  },
  {
    id: "54440108694a0f-3da1-471f-bd96-554545457",
    title: "Rapé",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d2",
    title: "poivre",
  },
  {
    id: "58694a0f-3da1-471f-bd96-55454557",
    title: "scalope",
  },
  {
    id: "54440108694a0f-3da1-471f-bd96-5545457",
    title: "Rapé",
  },
];

const IngrediantsComposition = () => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  const [toppings, setToppings] = useState([]);
  const state = useSelector((state: any) => state.entities.basketSlice.product);
  const isFocused = useIsFocused();

  useEffect(() => {
    console.log("haello");
    
    if (state.length > 0) {
      setToppings(state[0].toppings);
    }
  }, [isFocused]);
  console.log("toppings =============>", toppings);

  const renderItem = ({ item }: any) => {
    return <Item item={item} />;
  };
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
        width: "80%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
      }}
    >
      <FlatList
        showsVerticalScrollIndicator={false}
        data={toppings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={{ flex: 1, justifyContent: "center" }}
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
