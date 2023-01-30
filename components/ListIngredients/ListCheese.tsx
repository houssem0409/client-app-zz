import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import CheeseCard from "../ingredients/CheeseCard";
import { Ingrediant, IngrediantStocked } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants } from "../../services/Ingrediant.service";
import IngrediantsComposition from "./IngrediantsComposition";
import { listIngrediants } from "../../utils/mock/IngrediantFakeData";


const ListCheese = ({ setClickedCheese, clickedCheese , ingrediantList , setIngrediantList   }: any) => {
  const [pizzaQuantity , setPizzaQuantity] = useState(1)
  const scrollView = useRef();

    const getIgrediantList = () => {
      getIngrediants().then((response ) => {
        setIngrediantList(response)
      })
    }

  useEffect(() => {
      getIgrediantList()
  }, [])
  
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
        {ingrediantList?.length ? ingrediantList?.filter((ingrediant : Ingrediant ) => ingrediant.type == "Cheese").map((c : Ingrediant, index : any) => (
          <View key={index}>
            <Pressable testID="item-test" key={index} onPress={() => { 
              setClickedCheese(c) 
            }}>
              <CheeseCard key={index} props={c} clickedCheese={clickedCheese} setPizzaQuantity={setPizzaQuantity}  pizzaQuantity={pizzaQuantity} />
            </Pressable>
          </View>
        )) : <></>}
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
