import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Pressable,
} from "react-native";
import {
  Formik,
  FormikHelpers,
  FormikProps,
  Form,
  Field,
  FieldProps,
} from "formik";
import Icon from "react-native-vector-icons/AntDesign";
import CheeseCard from "../ingredients/CheeseCard";
import LegumeCard from "../ingredients/LegumeCard";
import { themeColors } from "../../utils/Theme/Colors";
import { Ingrediant, IngrediantStocked } from "../../utils/mock/PizzaClientDataList";
import { getIngrediants } from "../../services/Ingrediant.service";


const ListLegume = ({ setClickedCheese, clickedCheese  , ingrediantList , setIngrediantList}: any) => {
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
        {ingrediantList ? ingrediantList?.filter((ingrediant : Ingrediant) => ingrediant.type == "Légume" ).map((c : Ingrediant, index : any)  => (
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
