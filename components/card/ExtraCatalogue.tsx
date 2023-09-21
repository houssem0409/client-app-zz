import { FlatList, Pressable, View } from "react-native";
import Pizza from "../../utils/interfaces/Pizza";
import React from "react";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ExtraCard from "../ExtraCards/ExtraCard";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { checkIfActive } from "../../utils";
interface ItemProp {
  item: Pizza;
}
interface props {
  setModalHidden: (arg: boolean) => void;
  setSelectedPizza: (arg: Pizza) => void;
  catalogue: Pizza[];
  setHideTextFavoris: (args: boolean) => void;
  startAnimation?: any;
  setCatalogueType?: any;
}
const data = [
  { id: "0000", name: "Frites", price: 4 },
  { id: "0001", name: "Coca Cola 0.5L", price: 2 },
  { id: "0002", name: "Eau minérale 1.5L", price: 2 },
  { id: "0011", name: "Fanta 33CL", price: 2 },
  { id: "0003", name: "Frites", price: 4 },
  { id: "0004", name: "Coca Cola 0.5L", price: 2 },
  { id: "0004", name: "Eau minérale 1.5L", price: 2 },
  { id: "0005", name: "Frites", price: 4 },
  { id: "0006", name: "Coca Cola 0.5L", price: 2 },
  { id: "0007", name: "Eau minérale 1.5L", price: 2 },
  { id: "0008", name: "Frites", price: 4 },
  { id: "0009", name: "Coca Cola 0.5L", price: 2 },
  { id: "0010", name: "Eau minérale 1.5L", price: 2 },
];

const ExtraCatalogue = ({
  catalogue,
  setHideTextFavoris,
  startAnimation,
  setCatalogueType,
}: props) => {
  const store = useStore() as Store;
  const activeStores = useSelector(
    (state: Storage) => state.entities.activeStoresSlice.activeStores
  );

  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const addExtra = (item) => {
    try {
      store.dispatch({
        type: "basketSlice/addExtra",
        payload: { item },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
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
      <Pressable
        style={{ width: "100%", paddingHorizontal: 5, paddingVertical: 5 }}
        onPress={() => addExtra(item)}
        disabled={
          checkIfActive(activeStores) && stateAccount.toUpperCase() != "BLOCKED"
            ? true
            : false
        }
      >
        <View
          style={[
            item?.name == "PZZ_Start"
              ? { backgroundColor: "#FFFFFF" }
              : { backgroundColor: "#F9F9F9" },
            {
              minHeight: WINDOW_HEIGHT * 0.152,
              width: "100%",
              borderRadius: 9,
            },
            checkIfActive(activeStores) &&
            stateAccount.toUpperCase() != "BLOCKED"
              ? {}
              : {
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
          <ExtraCard item={item} />
        </View>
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
  const extraState = useSelector(
    (state: Storage) => state.entities.basketSlice.extra
  );
  return (
    <View
      style={[
        extraState.length > 0
          ? { flex: 1, paddingHorizontal: 5 }
          : { height: WINDOW_HEIGHT - WINDOW_HEIGHT * 0.355 },
        checkIfActive(activeStores) && stateAccount.toUpperCase() != "BLOCKED"
          ? {
              opacity: 0.5,
            }
          : {},
      ]}
    >
      <FlatList
        onScroll={handleScroll}
        showsVerticalScrollIndicator={false}
        data={catalogue}
        renderItem={renderItem}
        keyExtractor={(item: any) => item?.id}
        numColumns={3}
        ListHeaderComponent={() => {
          return <View></View>;
        }}
        columnWrapperStyle={{
          flex: 1,
          width: "38%",
          height: "70%",
        }}
      />
    </View>
  );
};

export default ExtraCatalogue;
