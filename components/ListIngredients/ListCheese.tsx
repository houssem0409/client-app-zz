import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";

import CheeseCard from "../ingredients/CheeseCard";
import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";

const ListCheese = ({ setClickedCheese, clickedCheese }: any) => {
  const [listCheese, setListCheese] = useState<Topping[]>([]);
  const [newListCheese, setNewListCheese] = useState<Topping[]>([]);

  const doGetListCheese = () => {
    getListIngrediant("cheese")
      .then((response) => {
        if (response.success) {
          response.content.map((cheese: Topping) => {
            cheese.quantity = 0;
          });
          setListCheese(response.content);
        }
        getQuantityFromStore(state, response.content);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const state = useSelector((state) => state);

  const getQuantityFromStore = (state: any, listCheese: Topping[]) => {
    if (state.entities.basketSlice.product.length > 0) {
      const currentToppings = state.entities.basketSlice.product[0].toppings;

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

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal={true}
      style={{
        display: "flex",
        alignContent: "space-between",
      }}
    >
      <View style={styles.container}>
        {listCheese?.length ? (
          newListCheese?.map((c: Topping, index: any) => (
            <View key={index}>
              <Pressable
                testID="item-test"
                key={index}
                onPress={() => {
                  setClickedCheese(c);
                }}
              >
                <CheeseCard
                  key={index}
                  props={c}
                  clickedCheese={clickedCheese}
                  setClickedCheese={setClickedCheese}
                />
              </Pressable>
            </View>
          ))
        ) : (
          <></>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
  },
});
export default ListCheese;
