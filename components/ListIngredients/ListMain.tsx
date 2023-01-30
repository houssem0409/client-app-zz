import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import MainIngredientCard from "../ingredients/MainIngredientCard";
import { Ingrediant, IngrediantStocked } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants } from "../../services/Ingrediant.service";


const ListMain = ({ setClickedCheese, clickedCheese , ingrediantList , setIngrediantList }: any) => {

  const scrollView = useRef();

    const getIgrediantList = () => {
      getIngrediants().then((response) => {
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
        {ingrediantList ? ingrediantList?.filter((ingrediant : Ingrediant) => ingrediant.type == "Viande").map((c : Ingrediant, index : any) => (
          <View key={index}>
            <Pressable testID="item-test" key={index} onPress={() => setClickedCheese(c)}>
              <MainIngredientCard key={index} props={c} clickedCheese={clickedCheese} />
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
export default ListMain;
