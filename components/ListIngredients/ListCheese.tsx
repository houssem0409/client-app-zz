import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { ScrollView as GestureScrollView } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";

import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";
import Pizza from "../../utils/interfaces/Pizza";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import BoxIngrediant from "../ingredients/BoxIngrediant";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
interface CProps {
  setClickedCheese: (arg: Topping) => void;
  clickedCheese: Topping;
}

const ListCheese = ({
  setClickedCheese,
  clickedCheese,
  modalResetIngrediants,
  setModalResetIngrediants,
}: any) => {
  const [newListCheese, setNewListCheese] = useState<Topping[]>([]);
  const { setNetworkError } = React.useContext(AppContext) as AppContextType;
  const [loading, setLoading] = useState(false);
  const isFocused = useIsFocused();
  const doGetListCheese = async () => {
    const country = await getFromSecureStorage("country");

    if (newListCheese.length > 0) {
      getQuantityFromStore(state, newListCheese);
      setLoading(false);
      return;
    } else {
      setLoading(true);
    }
    getListIngrediant("cheese", country)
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
      console.log("list cheese ===>", listCheese);

      setNewListCheese((prev) => {
        return [...listCheese]; // Make sure to spread the listCheese if it's an object array.
      });
    }
  };

  console.log("new list", newListCheese);

  useEffect(() => {
    if (isFocused) {
      doGetListCheese();
    }
  }, [state, isFocused, modalResetIngrediants, setModalResetIngrediants]);
  const scrollViewRef = React.useRef(null);
  const onPressBox = (index) => {
    scrollViewRef.current.scrollTo({ x: index * boxWidth, animated: true });
  };

  const boxWidth = 100;

  return (
    <GestureScrollView
      ref={scrollViewRef}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {loading ? (
        <View style={styles.loadingContainer}>
          <AnimatedLottieView
            source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={styles.animationStyle}
            speed={3}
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
                    modalResetIngrediants={modalResetIngrediants}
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
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: WINDOW_WIDTH,
    height: "100%",
  },
  animationStyle: {
    alignSelf: "center",
    width: "35%",
    justifyContent: "center",
    height: "40%",
  },
});
export default ListCheese;
