import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import LegumeCard from "../ingredients/LegumeCard";
import { Ingrediant } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants, getListIngrediant } from "../../services/Ingrediant.service";


const ListLegume = ({ setClickedCheese, clickedCheese  , ingrediantList , setIngrediantList}: any) => {

  const [listVegetables, setListVegetables] = useState<any>([]);
  const scrollView = useRef();

  const doGetListVegetables = () => {
    getListIngrediant("vegtables").then((response) => {
      if (response.success) {
        setListVegetables(response.content);
      }
    });
  };

  useEffect(() => {
    doGetListVegetables();
  }, []);


  useEffect(() => {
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
        {listVegetables ? listVegetables?.map((c : Ingrediant, index : any)  => (
          <View key={index}>
            <Pressable testID="item-test" key={index} onPress={() => setClickedCheese(c)}>
              <LegumeCard key={index} props={c} clickedCheese={clickedCheese} />
            </Pressable>
          </View>
        )): <></>}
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
export default ListLegume;
