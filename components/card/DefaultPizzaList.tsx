import {
  FlatList,
  Pressable,
  View,
  StyleSheet,
  RefreshControl,
  Text,
} from "react-native";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import Pizza from "../../utils/interfaces/Pizza";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import LottieView from "lottie-react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

interface ItemProp {
  item: Pizza;
}
interface props {
  setModalHidden: (arg: boolean) => void;
  setSelectedPizza: (arg: Pizza) => void;
  catalogue: Pizza[];
  doGetPizzaCatalogue: any;
  setCatalogueType: any;
  catalogueType: any;
}

const DefaultPizzaList = ({
  setModalHidden,
  setSelectedPizza,
  catalogue,
  doGetPizzaCatalogue,
  setCatalogueType,
  catalogueType,
  isVisible,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;
  const [refreshing, setRefreshing] = useState(false);

  const activeStores: any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.activeStores]; // Creates a new array
  });

  const stateAccount = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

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
        console.log("error redux store----------", error);
      }
    }
  };

  const pizzaClick = (item: Pizza) => {
    if (item?.name == "PZZ_Start") {
      personaliserAction(item);
      return;
    } else {
      setModalHidden(true);
      setSelectedPizza(item);
    }
  };
  const flatListRef = useRef<FlatList>(null);

  // This memoizes the grouped catalogue
  const groupedCatalogue = useMemo(() => {
    const groups = catalogue.reduce((acc, item) => {
      if (!acc[item.type]) {
        acc[item.type] = [];
      }
      acc[item.type].push(item);
      return acc;
    }, {} as Record<string, Pizza[]>);
  
    const sortedTypes = ["Pizza", "Makloub", "Calzone", "Baguette"];
  
    return sortedTypes.map((type) => ({
      type,
      items: groups[type] || [], // Ensure every type exists, even if empty
    }));
  }, [catalogue]);
  

  const selectedIndex = useMemo(() => {
    return groupedCatalogue.findIndex((group) => group.type === catalogueType);
  }, [groupedCatalogue, catalogueType]);

  useEffect(() => {
    if (flatListRef?.current && selectedIndex !== -1) {
      flatListRef?.current.scrollToIndex({
        index: selectedIndex,
        animated: true,
        viewPosition: 0.5, // Centers the selected item
      });
    }
  }, [selectedIndex]);

  const onScroll = useCallback(
    (event) => {
      const contentOffsetY = event.nativeEvent.contentOffset.y;

      // Determine which section is currently visible based on scroll position
      const index = groupedCatalogue.findIndex(
        (group) =>
          contentOffsetY >= group.index * (WINDOW_HEIGHT * 0.6) &&
          contentOffsetY < (group.index + 1) * (WINDOW_HEIGHT * 0.6)
      );

      if (index !== -1) {
        setCatalogueType(groupedCatalogue[index].type); // Update the selected tab
      }
    },
    [groupedCatalogue, setCatalogueType]
  );

  const renderItem = ({ item }: ItemProp) => {
    return (
      <View style={styles.itemContainer}>
        <Item item={item} />
      </View>
    );
  };

  const Item = ({ item }: ItemProp) => {
    return (
      <Pressable style={styles.Container} onPress={() => pizzaClick(item)}>
        <View
          style={[
            item?.name == "PZZ_Start"
              ? { backgroundColor: "#FFFFFF" }
              : { backgroundColor: themeColors.MessageContentText },
            styles.content,
            activeStores?.length <= 0 && stateAccount.toUpperCase() != "BLOCKED"
              ? {}
              : {
                  shadowColor: "#0000008C",
                  shadowOffset: { width: -2, height: 4 },
                  shadowOpacity: 0.28,
                  shadowRadius: 6,
                  elevation: 6,
                },
          ]}
        >
          <DefaultPizza pizzaName={item?.name} />
        </View>
      </Pressable>
    );
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    doGetPizzaCatalogue();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderedJSX = useMemo(() => {
    return (
      <View style={[styles.flatListContainer]}>
        {groupedCatalogue.length > 0 ? (
          <FlatList
            ref={flatListRef}
            data={groupedCatalogue}
            keyExtractor={(item) => item.type}
            renderItem={
              ({ item }) =>
                item?.items?.length > 0 ? (
                  <View>
                    <Text style={styles.sectionTitle}>{item.type}</Text>
                    <FlatList
                      data={item.items}
                      renderItem={renderItem}
                      keyExtractor={(pizza) => pizza?.id}
                      numColumns={2}
                      columnWrapperStyle={styles.ColumnWrapperStyle}
                    />
                  </View>
                ) : (
                  <View style={styles.emptySection}>
                  <AppText style={styles.emptyText}>{item?.type} pas disponible</AppText>
                </View>
                ) // Return null instead of an empty fragment
            }
            getItemLayout={(data, index) => ({
              length: WINDOW_HEIGHT * 0.6, // Set this to your item's height
              offset: WINDOW_HEIGHT * 0.6 * index,
              index,
            })}
            onScrollToIndexFailed={(info) => {
              flatListRef.current?.scrollToOffset({
                offset: info.averageItemLength * info.index,
                animated: true,
              });
            }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        ) : (
          <View style={styles.emptyContainer}>
            <LottieView
              source={require("./../../assets/lottie-animations/Animation-boo.json")}
              autoPlay
              loop
              style={styles.lottieAnimation}
            />
          </View>
        )}
      </View>
    );
  }, [groupedCatalogue, activeStores?.length]);

  return renderedJSX;
};

const styles = StyleSheet.create({
  Container: {
    width: "100%",
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  content: {
    height: WINDOW_HEIGHT * 0.192,
    width: "100%",
    borderRadius: 9,
  },
  flatListContainer: {
    paddingHorizontal: 5,
    height: "100%",
  },
  ColumnWrapperStyle: {
    flex: 1,
    width: "58%",
    height: "70%",
  },
  itemContainer: {
    width: "80%",
    margin: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    paddingHorizontal: 10,
    color: "#333",
  },
  emptyContainer: {
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  lottieAnimation: {
    alignSelf: "center",
    height: "60%",
    width: "60%",
  },
  emptySection: {
    height: 100,
    width: "100%",
    backgroundColor: "#FFE5E5", // Light red background for a softer look
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  emptyText: {
    color: "#D32F2F", // A deeper red for contrast
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default DefaultPizzaList;
