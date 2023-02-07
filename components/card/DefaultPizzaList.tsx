import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import DefaultPizza from "../PizzaCards/DefaultPizza";

const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "Start",
  },
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "margherita",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "tuna",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f144",
    title: "mexican",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa9744453",
    title: "pepperoni",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa95453",
    title: "vegetarian",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa9485983",
    title: "four-season",
  },
];

const DefaultPizzaList = ({ setModalHidden, sellingType , setSelectedPizza}: any) => {
  const renderItem = ({ item }: any) => {
    return (
      <View>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: any) => {
    return (
      <Pressable onPress={() => {
        setModalHidden(true)
        setSelectedPizza(item)
      }}>
        <View
          style={[
            item?.title == "Start"
              ? { backgroundColor: "#F3F3F3" }
              : { backgroundColor: themeColors.pizzaBgColor },
            {
              height: 140,
              width: 170,

              justifyContent: "center",
              borderRadius: 5,
              alignItems: "center",
              padding: 10,
              margin: 5,
            },
          ]}
        >
          <DefaultPizza pizzaName={item?.title} />
        </View>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "700",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          {item?.title}
        </Text>
      </Pressable>
    );
  };
  return (
    <ScrollView
      testID="DefaultPizzaList-container-test-id"
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
      style={{ width: "100%" }}
    >
      <View style={{ justifyContent: "center", alignSelf: "center" }}>
        <ScrollView horizontal={true} style={{ width: "100%" }}>
          <FlatList
            data={DATA}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{
              flex: 1,
              justifyContent: "center",
            }}
          />
        </ScrollView>
      </View>
    </ScrollView>
  );
};

export default DefaultPizzaList;
