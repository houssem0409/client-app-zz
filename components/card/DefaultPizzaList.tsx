import { FlatList, Pressable, Text, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import Pizza from "../../utils/interfaces/Pizza";
import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import AppText from "../Buttons/AppText";
interface ItemProp {
  item: Pizza;
}
interface props {
  setModalHidden: (arg: boolean) => void;
  setSelectedPizza: (arg: Pizza) => void;
  catalogue: Pizza[];
  setHideTextFavoris: (args: boolean) => void;
}

const DefaultPizzaList = ({
  setModalHidden,
  setSelectedPizza,
  catalogue,
  setHideTextFavoris,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;

  const personaliserAction = (selectedPizza) => {
    if (typeof selectedPizza == "object") {
      const objCopy = { ...selectedPizza };
      objCopy.quantity = 1;
      try {
        store.dispatch({
          type: "basketSlice/add",
          payload: { selectedPizza: objCopy },
        });
        setModalHidden(false);
        navigation.navigate("PizzaSize");
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };

  const pizzaClick = (item: Pizza) => {
    console.log(item);
    if (item?.name == "PZZ_Start") {
      personaliserAction(item);
      return;
    } else {
      setModalHidden(true);
      setSelectedPizza(item);
    }
  };

  const renderItem = ({ item }: ItemProp) => {
    return (
      <View style={{ width: "80%", margin: 5 }}>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: ItemProp) => {
    return (
      <Pressable style={{ width: "100%" }} onPress={() => pizzaClick(item)}>
        <View
          style={[
            item?.name == "PZZ_Start"
              ? { backgroundColor: "#FFFFFF" }
              : { backgroundColor: "#F9F9F9" },
            {
              height: 140,
              width: "100%",
              borderRadius: 9,
              padding: 10,
              margin: 5,
              shadowColor: "#0000008C",
              

              shadowOffset: {
                width: -2,
                height: 4,
              },
              shadowOpacity: 0.28,
              shadowRadius: 6,

              elevation: 6,
            },
          ]}
        >
          <DefaultPizza pizzaName={item?.name} />
        </View>
        <AppText
           fontSize={14}
          fontWeight={400}
          style={{textAlign : "center" , marginTop : 5}}
        >
          Pizza{" "}
          {item?.name == "PZZ_Start" ? "Personaliser" : item?.name.substring(4)}
        </AppText>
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
    <View style={{ flex: 1 }}>
      <FlatList
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        data={catalogue}
        renderItem={renderItem}
        keyExtractor={(item: Pizza) => item?.id}
        numColumns={2}
        ListHeaderComponent={() => {
          return <View style={{ height: WINDOW_HEIGHT * 0.06 + 10 }}></View>;
        }}
        columnWrapperStyle={{
          flex: 1,
          width: "58%",
          height: "70%",
        }}
      />
    </View>
  );
};

export default DefaultPizzaList;
