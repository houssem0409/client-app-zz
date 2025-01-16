import {
  FlatList,
  Pressable,
  View,
  StyleSheet,
  RefreshControl,
} from "react-native";
import DefaultPizza from "../PizzaCards/DefaultPizza";
import Pizza from "../../utils/interfaces/Pizza";
import React, { useCallback, useMemo, useState } from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import LottieView from "lottie-react-native";
import AppText from "../Buttons/AppText";
import { themeColors } from "../../utils/Theme/Colors";

interface ItemProp {
  item: Pizza;
}
interface props {
  setModalHidden: (arg: boolean) => void;
  setSelectedPizza: (arg: Pizza) => void;
  catalogue: Pizza[];
  doGetPizzaCatalogue: any;
}

const DefaultPizzaList = ({
  setModalHidden,
  setSelectedPizza,
  catalogue,
  doGetPizzaCatalogue,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;
  const [refreshing, setRefreshing] = useState(false);

  const activeStores : any = useSelector((state: Storage) => {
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

  const renderItem = ({ item }: ItemProp) => {
    return (
      <View style={styles.itemContainer}>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: ItemProp) => {
    return (
      <Pressable
        style={styles.Container}
        onPress={() => pizzaClick(item)}
        disabled={
          activeStores?.length <= 0 && stateAccount.toUpperCase() != "BLOCKED"
            ? true
            : false
        }
      >
        <View
          style={[
            item?.name == "PZZ_Start"
              ? { backgroundColor: "#FFFFFF" }
              : { backgroundColor: themeColors.MessageContentText},
            styles.content,
            activeStores?.length <= 0 && stateAccount.toUpperCase() != "BLOCKED"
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
          <DefaultPizza pizzaName={item?.name} />
        </View>
      </Pressable>
    );
  };

  const onRefresh = useCallback(() => {
    doGetPizzaCatalogue();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderedJSX = useMemo(() => {
    return (
      <View
        style={[
          activeStores?.length <= 0 && stateAccount.toUpperCase() != "BLOCKED"
            ? { opacity: 0.5 }
            : {},
          styles.flatListContainer,
        ]}
      >
        {catalogue?.length > 0 ? (
          // valider
          <FlatList
            showsVerticalScrollIndicator={false}
            data={catalogue}
            renderItem={renderItem}
            keyExtractor={(item: Pizza) => item?.id}
            numColumns={2}
            ListHeaderComponent={() => {
              return <View></View>;
            }}
            columnWrapperStyle={styles.ColumnWrapperStyle}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor="#FF0000" // Color of the refresh indicator
              />
            }
          />
        ) : (
          <View style={{ height: "100%", width: "100%", alignItems: "center" }}>
            <AppText>Pas de pizza disponible pour le moment</AppText>

            <LottieView
              source={require("./../../assets/lottie-animations/Animation-boo.json")}
              autoPlay
              loop
              style={{ alignSelf: "center" }}
            />
          </View>
        )}
      </View>
    );
  }, [catalogue ,  activeStores?.length ]);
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
    flex: 1,
    paddingHorizontal: 5,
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
});

export default DefaultPizzaList;
