import React, { useEffect, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";

import MainIngredientCard from "../ingredients/MainIngredientCard";
import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { ScrollView as GestureScrollView } from "react-native-gesture-handler";

interface CProps {
  setClickedCheese: (arg: Topping) => void;
  clickedCheese: Topping;
}
const ListMain = ({ setClickedCheese, clickedCheese }: CProps) => {
  const [newListMeats, setNewListMeats] = useState<Topping[]>([]);
  const [showError, setShowError] = useState<Boolean>(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    sellingType,
    networkError,
    setNetworkError,
    screenRedirection,
    setScreenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const doGetListCheese = () => {
    if (newListMeats.length > 0) {
      setLoading(false);
      getQuantityFromStore(state, newListMeats);

      return;
    } else {
      setLoading(true);
    }
    getListIngrediant("meat")
      .then((response) => {
        if (!response.success && response.status == 500) {
          setLoading(false);
          setScreenRedirection("PizzaTopping");
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setLoading(false);
          response.content.map((meat: Topping) => {
            meat.quantity = 0;
          });
        }
        getQuantityFromStore(state, response.content);
      })
      .catch((error) => {
        setLoading(false);
        setShowError(true);
        setErrorMessage(error.message);
        console.log(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );

  const getQuantityFromStore = (state: Pizza[], listMeats: Topping[]): void => {
    if (state.length > 0) {
      const currentToppings = state[0].toppings;

      if (currentToppings.length <= 0) {
        for (let i = 0; i < listMeats.length; i++) {
          listMeats[i].quantity = 0;
        }
      }
      for (let i = 0; i < listMeats.length; i++) {
        for (let j = 0; j < currentToppings.length; j++) {
          if (currentToppings[j].toppingName === listMeats[i].toppingName) {
            listMeats[i].quantity = currentToppings[j].quantity;
            break;
          }
        }
      }

      setNewListMeats(listMeats);
    }
  };

  useEffect(() => {
    doGetListCheese();
  }, [state, networkError]);
  const scrollViewRef = React.useRef(null);
  const onPressBox = (index) => {
    scrollViewRef.current.scrollTo({ x: index * boxWidth, animated: true });
  };

  const boxWidth = 140; // Adjust this value according to your box size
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
          {newListMeats.length > 0 ? (
            newListMeats?.map((c: Topping, index: any) => (
              <View key={index}>
                <Pressable
                  testID="item-test"
                  key={index}
                  onPress={() => {
                    setClickedCheese(c);
                    onPressBox(index);
                  }}
                >
                  <MainIngredientCard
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
export default ListMain;
