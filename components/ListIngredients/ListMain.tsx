import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import MainIngredientCard from "../ingredients/MainIngredientCard";
import { Ingrediant } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants, getListIngrediant } from "../../services/Ingrediant.service";


const ListMain = ({ setClickedCheese, clickedCheese , ingrediantList , setIngrediantList }: any) => {
  const [listMeats, setListMeats] = useState<any>([]);
  const scrollView = useRef();

  const doGetListMeats = () => {
    getListIngrediant("meat").then((response) => {
      if (response.success) {
        setListMeats(response.content);
      }
    });
  };

  useEffect(() => {
    doGetListMeats();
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
        {listMeats ? listMeats?.map((c : Ingrediant, index : any) => (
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
