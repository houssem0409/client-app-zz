import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import CheeseCard from "../ingredients/CheeseCard";
import { Ingrediant } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants, getListIngrediant } from "../../services/Ingrediant.service";


const ListCheese = ({ setClickedCheese, clickedCheese , ingrediantList , setIngrediantList   }: any) => {
  const [pizzaQuantity , setPizzaQuantity] = useState(1)
  const [listCheese , setListCheese ] = useState<any>([])
  const scrollView = useRef();

  const doGetListCheese = () => {
    getListIngrediant("cheese").then((response) => {
      if(response.success){
       setListCheese(response.content)
      }

    })
  }
  
  useEffect(() => {
    doGetListCheese()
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
        {listCheese?.length ? listCheese?.map((c : Ingrediant, index : any) => (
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
