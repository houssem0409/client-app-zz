import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import Icon from "react-native-vector-icons/Entypo";
import { useState } from "react";
const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "Start",
  },
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "PZZ_Margherita",
  },
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb255a",
    title: "PZZ_Margherita",
  },
];

const DefaultPizzaList = ({
  setModalHidden,
  sellingType,
  setSelectedPizza,
  catalogue,
  setModalFavoriteHidden
}: any) => {
  const [hideTextFavoris, setHideTextFavoris] = useState(false);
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
      {!hideTextFavoris ? (
        <View
          style={{
            height: 44,
            width: "28%",
            position: "absolute",
            zIndex: 2,
            justifyContent: "flex-end",
            alignContent: "flex-end",
            alignSelf: "flex-end",
            bottom: 0,
            paddingRight: 10,
          }}
        >
          <View
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#FFF5E1",
              justifyContent: "center",
              borderRadius: 40,
              alignItems: "flex-start",
              paddingLeft: 10,
            }}
          >
            <Text>Favoris</Text>
          </View>
        </View>
      ) : (
        <></>
      )}

      <View
        style={{
          height: 44,
          width: "12%",
          position: "absolute",
          zIndex: 3,
          justifyContent: "flex-end",
          alignContent: "flex-end",
          alignSelf: "flex-end",
          bottom: 0,
          paddingRight: 10,
        }}
      >
        <Pressable
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#FEBF3F",
            justifyContent: "center",
            borderRadius: 40,
            alignItems: "center",
          }}
          onPress={() => setModalFavoriteHidden(true)}
        >
          <Icon name="star" size={22} color="white" />
        </Pressable>
      </View>
    </View>
  );
};

export default DefaultPizzaList;
