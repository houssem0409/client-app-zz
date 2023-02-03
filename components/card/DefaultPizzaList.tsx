import { FlatList, Pressable, ScrollView, Text, View } from "react-native"
import { themeColors } from "../../utils/Theme/Colors";
import DefaultPizza from "../PizzaCards/DefaultPizza";

const DATA = [
    {
      id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
      title: "pizza thon",
    },
    {
      id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
      title: "pizza salami",
    },
    {
      id: "58694a0f-3da1-471f-bd96-145571e29d72",
      title: "pizza margeritte",
    },
    {
      id: "58694a0f-3da1-471f-bd96-554545457",
      title: "pizza speciale",
    },
    {
      id: "5558694a0f-3da1-471f-bd96-554545457",
      title: "pizza fruit de mer",
    },
    {
      id: "5118694a0f-3da1-471f-bd96-554545457",
      title: "pizza fruit de mer",
    },
    {
      id: "5500694a0f-3da1-471f-bd96-554545457",
      title: "pizza fruit de mer",
    },
  ];

const DefaultPizzaList = ({setModalHidden , sellingType} : any) => {

    const renderItem = ({ item }: any) => {
        return (
          <View>
            <Item item={item} />
          </View>
        );
      };
      const Item = ({ item }: any) => {
        return (
          <Pressable onPress={() => setModalHidden(true)}>
            <View
              style={[
                sellingType == "delivery"
                  ? { backgroundColor: themeColors.secondaryColor }
                  : { backgroundColor: themeColors.secondaryViolet },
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
              <DefaultPizza />
            </View>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "700",
                textAlign: "center",
                justifyContent: "center",
              }}
            >
              {item?.title}{" "}
            </Text>
          </Pressable>
        );
      };
    return(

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
    )
}

export default DefaultPizzaList