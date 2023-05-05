import React, { useEffect, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";

import LegumeCard from "../ingredients/LegumeCard";
import { getListIngrediant } from "../../services/Ingrediant.service";
import { useSelector } from "react-redux";
import Topping from "../../utils/interfaces/Topping";
import Pizza from "../../utils/interfaces/Pizza";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
interface CProps {
  setClickedCheese: (arg: Topping) => void;
  clickedCheese: Topping;
}
const ListLegume = ({ setClickedCheese, clickedCheese }: CProps) => {
  const [newListVegtables, setNewListVegtables] = useState<Topping[]>([]);
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const doGetListCheese = () => {
    getListIngrediant("vegtables")
      .then((response) => {
        if(!response.success && response.status == 500){
          setNetworkError(true)
          return
        }
        if (response.success) {
          response.content.map((vegtable: Topping) => {
            vegtable.quantity = 0;
          });
        }
        getQuantityFromStore(state, response.content);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const state = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );

  const getQuantityFromStore = (
    state: Pizza[],
    listVegtables: Topping[]
  ): void => {
    if (state.length > 0) {
      const currentToppings = state[0].toppings;

      for (let i = 0; i < listVegtables.length; i++) {
        for (let j = 0; j < currentToppings.length; j++) {
          if (currentToppings[j].toppingName === listVegtables[i].toppingName) {
            listVegtables[i].quantity = currentToppings[j].quantity;
            break;
          }
        }
      }
      setNewListVegtables(listVegtables);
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
        {newListVegtables.length > 0 ? (
          newListVegtables?.map((c: Topping, index: any) => (
            <View key={index}>
              <Pressable
                testID="item-test"
                key={index}
                onPress={() => setClickedCheese(c)}
              >
                <LegumeCard
                  key={index}
                  props={c}
                  clickedCheese={clickedCheese}
                  setClickedCheese={setClickedCheese}
                />
              </Pressable>
            </View>
          ))
        ) : (
          <View style={{height : "100%"}}></View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
  },
});
export default ListLegume;
