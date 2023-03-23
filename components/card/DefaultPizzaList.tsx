import { FlatList, Pressable, Text, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import Icon from "react-native-vector-icons/Entypo";
import { useState } from "react";
import Pizza from "../../utils/interfaces/Pizza";

interface props {
  setModalHidden: (arg: boolean) => void;
  sellingType: string;
  setSelectedPizza: (arg: any) => void;
  catalogue: Pizza[];
  setModalFavoriteHidden: (arg: boolean) => void;
  setHideTextFavoris: (args: boolean) => void;
}

const DefaultPizzaList = ({
  setModalHidden,
  sellingType,
  setSelectedPizza,
  catalogue,
  setModalFavoriteHidden,
  setHideTextFavoris,
}: any) => {
  const renderItem = ({ item }: any) => {
    return (
      <View style={{ width: "80%", margin: 5 }}>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: any) => {
    return (
      <Pressable
        style={{ width: "100%" }}
        onPress={() => {
          setModalHidden(true);
          setSelectedPizza(item);
        }}
      >
        <View
          style={[
            item?.name == "Start"
              ? { backgroundColor: "#F3F3F3" }
              : { backgroundColor: themeColors.pizzaBgColor },
            {
              height: 140,
              width: "100%",
              borderRadius: 5,
              padding: 10,
              margin: 5,
            },
          ]}
        >
          <DefaultPizza pizzaName={item?.name} />
        </View>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          Pizza {item?.name.substring(4)}
        </Text>
      </Pressable>
    );
  };
  const handleScroll = (event) => {
    if (event.nativeEvent.contentOffset.y === 0) {
      setHideTextFavoris(false);
    } else {
      setHideTextFavoris(true);
    }
  };
  return (
    <View style={{ width: "100%", height: "100%" }}>
      <View style={{ width: "100%", height: "95%", zIndex: 1 }}>
        <FlatList
          onScroll={handleScroll}
          showsVerticalScrollIndicator={false}
          data={catalogue}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{
            flex: 1,
            width: "58%",
            height: "90%",
          }}
        />
      </View>
    </View>
  );
};

export default DefaultPizzaList;
