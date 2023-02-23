import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";

import MainIngredientCard from "../ingredients/MainIngredientCard";
import { Ingrediant } from "../../utils/mock/PizzaClientDataList";
import {
  getIngrediants,
  getListIngrediant,
} from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";

const ListMain = ({
  setClickedCheese,
  clickedCheese,
  ingrediantList,
  setIngrediantList,
}: any) => {
  const [pizzaQuantity, setPizzaQuantity] = useState(1);
  const [listMeats, setListMeats] = useState<Topping[]>([]);
  const [myQuantity, setMyQuantity] = useState(0);
  const [newListMeats, setNewListMeats] = useState<Topping[]>([]);
  const scrollView = useRef();

  const doGetListCheese = () => {
    getListIngrediant("meat").then((response) => {
      if (response.success) {
        response.content.map((meat : Topping) => {
          meat.quantity = 0;
        });
        setListMeats(response.content);
      }
      getQuantityFromStore(state, response.content);
    }).catch(error => {
      console.log(error.message);
  })
  };
  const state = useSelector((state) => state);

  const getQuantityFromStore = (state : any, listMeats : Topping[]) => {
    if (state.entities.basketSlice.product.length > 0) {
      const currentToppings = state.entities.basketSlice.product[0].toppings;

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
  }, []);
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
        {newListMeats ? (
          newListMeats?.map((c: Topping, index: any) => (
            <View key={index}>
              <Pressable
                testID="item-test"
                key={index}
                onPress={() => setClickedCheese(c)}
              >
                <MainIngredientCard
                  key={index}
                  props={c}
                  clickedCheese={clickedCheese}
                  myQuantity={myQuantity}
                  setMyQuantity={setMyQuantity}
                  getQuantityFromStore={getQuantityFromStore}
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
export default ListMain;
