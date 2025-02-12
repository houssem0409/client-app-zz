import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";

import MainIngredientCard from "../ingredients/MainIngredientCard";
import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";
import Pizza from "../../utils/interfaces/Pizza";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import { ScrollView as GestureScrollView } from "react-native-gesture-handler";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";

interface CProps {
  setClickedCheese: (arg: Topping) => void;
  clickedCheese: Topping;
}
const ListMain = ({ setClickedCheese, clickedCheese }: CProps) => {
  const [newListMeats, setNewListMeats] = useState<Topping[]>([]);
  const [loading, setLoading] = useState(false);

  const { networkError, setNetworkError, setScreenRedirection } =
    React.useContext(AppContext) as AppContextType;
  const doGetListCheese = async () => {
    const country = await getFromSecureStorage("country");

    if (newListMeats.length > 0) {
      setLoading(false);
      getQuantityFromStore(state, newListMeats);

      return;
    } else {
      setLoading(true);
    }
    getListIngrediant("meat", country)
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

      setNewListMeats((prev) => {
        return [...listMeats]; // Make sure to spread the listCheese if it's an object array.
      });
    }
  };

  useEffect(() => {
    doGetListCheese();
  }, [state, networkError]);
  const scrollViewRef = React.useRef(null);
  const onPressBox = (index) => {
    scrollViewRef.current.scrollTo({ x: index * boxWidth, animated: true });
  };

  const boxWidth = 140;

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
              width: "35%",
              justifyContent: "center",
              height: "40%",
            }}
            speed={3}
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
