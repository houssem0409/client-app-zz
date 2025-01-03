import { FlatList, Pressable, View, StyleSheet } from "react-native";
import Pizza from "../../utils/interfaces/Pizza";
import React, { useMemo } from "react";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ExtraCard from "../ExtraCards/ExtraCard";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import AppText from "../Buttons/AppText";
import { themeColors } from "../../utils/Theme/Colors";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
interface ItemProp {
  item: Pizza;
}
interface props {
  catalogue: Pizza[];
}

const ExtraCatalogue = ({ catalogue }: props) => {
  const store = useStore() as Store;
  const activeStores : any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.activeStores]; // Creates a new array
  });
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
  const getCountry = async () => {
    const country = getFromSecureStorage("country");
    return country;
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
              : { backgroundColor: themeColors.MessageContentText },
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
        {catalogue?.length > 0 ? (
          <FlatList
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
        ) : (
          <View style={styles.emptyList}>
            <AppText>Pas de Extra pour le moment !</AppText>
          </View>
        )}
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
  emptyList: {
    height: "70%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ExtraCatalogue;
