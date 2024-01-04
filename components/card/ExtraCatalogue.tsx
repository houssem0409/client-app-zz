import { FlatList, Pressable, View, StyleSheet } from "react-native";
import Pizza from "../../utils/interfaces/Pizza";
import React, { useMemo } from "react";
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

const ExtraCatalogue = ({ catalogue, setHideTextFavoris }: props) => {
  const store = useStore() as Store;
  const activeStores = useSelector(
    (state: Storage) => state?.entities?.activeStoresSlice?.activeStores
  );

  const stateAccount = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const addExtra = (item) => {
    try {
      store.dispatch({
        type: "basketSlice/addExtra",
        payload: { item },
      });
    } catch (error) {
      console.log("errorrrr ----------", error);
    }
  };

  const renderItem = ({ item }: ItemProp) => {
    return (
      <View style={styles.renderItemContainer}>
        <Item item={item} />
      </View>
    );
  };

  const Item = ({ item }: ItemProp) => {
    return (
      <Pressable
        style={styles.itemContainer}
        onPress={() => addExtra(item)}
        disabled={
          activeStores <= 0 && stateAccount.toUpperCase() != "BLOCKED"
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
            activeStores <= 0 && stateAccount.toUpperCase() != "BLOCKED"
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
    (state: Storage) => state?.entities?.basketSlice?.extra
  );

  const renderedJSX = useMemo(() => {
    return (
      <View
        style={[
          extraState.length > 0
            ? { flex: 1, paddingHorizontal: 5 }
            : { height: WINDOW_HEIGHT - WINDOW_HEIGHT * 0.355 },
          activeStores <= 0 && stateAccount.toUpperCase() != "BLOCKED"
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
          columnWrapperStyle={styles.ColumnWrapperStyle}
        />
      </View>
    );
  }, [catalogue]);
  return renderedJSX;
};

const styles = StyleSheet.create({
  Container: {
    width: "100%",
    paddingHorizontal: 5,
    paddingVertical: 5,
  },

  ColumnWrapperStyle: {
    flex: 1,
    width: "38%",
    height: "70%",
  },
  renderItemContainer: {
    width: "80%",
    margin: 5,
  },
  itemContainer: {
    width: "100%",
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
});

export default ExtraCatalogue;
