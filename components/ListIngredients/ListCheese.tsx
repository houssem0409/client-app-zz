import React, { useEffect, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";
import { TouchableOpacity, Text } from "react-native";
import { useScrollToTop } from "@react-navigation/native";
import { ScrollView as GestureScrollView } from "react-native-gesture-handler";

import CheeseCard from "../ingredients/CheeseCard";
import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import BoxIngrediant from "../ingredients/BoxIngrediant";
interface CProps {
  setClickedCheese: (arg: Topping) => void;
  clickedCheese: Topping;
}

const ListCheese = ({ setClickedCheese, clickedCheese }: CProps) => {
  const [newListCheese, setNewListCheese] = useState<Topping[]>([]);
  const {
    sellingType,
    networkError,
    setNetworkError,
    screenRedirection,
    setScreenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const [loading, setLoading] = useState(false);

  const doGetListCheese = () => {
    if (newListCheese.length > 0) {
      getQuantityFromStore(state, newListCheese);
      setLoading(false);
      return;
    }
    getListIngrediant("cheese")
      .then((response) => {
        if (!response.success && response.status == 500) {
          setLoading(false);
          setNetworkError(true);
          return;
        }

        if (response.success) {
          response.content.map((cheese: Topping) => {
            cheese.quantity = 0;
          });
          setLoading(false);
        }
        getQuantityFromStore(state, response.content);
      })
      .catch((error) => {
        console.log(error.message);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );

  const getQuantityFromStore = (
    state: Pizza[],
    listCheese: Topping[]
  ): void => {
    if (state.length > 0) {
      const currentToppings = state[0].toppings;

      if (currentToppings.length <= 0) {
        for (let i = 0; i < listCheese.length; i++) {
          listCheese[i].quantity = 0;
        }
      }
      for (let i = 0; i < listCheese.length; i++) {
        for (let j = 0; j < currentToppings.length; j++) {
          if (currentToppings[j].toppingName === listCheese[i].toppingName) {
            listCheese[i].quantity = currentToppings[j].quantity;
            break;
          }
        }
      }

      setNewListCheese(listCheese);
    }
  };

  useEffect(() => {
    doGetListCheese();
  }, [state]);
  const scrollViewRef = React.useRef(null);
  const onPressBox = (index) => {
    scrollViewRef.current.scrollTo({ x: index * boxWidth, animated: true });
  };

  const boxWidth = 100; // Adjust this value according to your box size
  const numBoxes = 10; // Adjust this value based on your box count

  return (
    <GestureScrollView
      ref={scrollViewRef}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {loading ? (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            width: WINDOW_WIDTH,
            height: "100%",
          }}
        >
          <AnimatedLottieView
            source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={{
              alignSelf: "center",
              width: "100%",
              height: "50%",
              justifyContent: "center",
            }}
          />
        </View>
      ) : (
        <View style={styles.container}>
          {newListCheese?.length > 0 ? (
            newListCheese?.map((c: Topping, index: any) => (
              <View key={index}>
                <Pressable
                  testID="item-test"
                  key={index}
                  onPress={() => {
                    setClickedCheese(c);
                    onPressBox(index);
                  }}
                >
                  <BoxIngrediant
                    key={index}
                    props={c}
                    clickedCheese={clickedCheese}
                    setClickedCheese={setClickedCheese}
                  />
                </Pressable>
              </View>
            ))
          ) : (
            <View style={{ height: "100%" }}></View>
          )}
        </View>
      )}
    </GestureScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
  },
});
export default ListCheese;
