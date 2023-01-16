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
import MainIngredientCard from "../ingredients/MainIngredientCard";


const ListMain = ({ setClickedCheese, clickedCheese }: any) => {
  const list = [
    { name: "Scalope", weight: "200gr", price: 7 },
    { name: "Poulpe", weight: "200gr", price: 8 },
    { name: "Thon", weight: "200gr", price: 4 },
    { name: "Cordon Blue", weight: "200gr", price: 5 },
    { name: "Chawarma", weight: "200gr", price: 4 },
    { name: "Scalope panée", weight: "200gr", price: 2 },
  ];
  const scrollView = useRef();
  return (
    <ScrollView
      horizontal={true}
      style={{
        display: "flex",
        alignContent: "space-between",
      }}
    >
      <View style={styles.container}>
        {list.map((c, index) => (
          <View key={index}>
            <Pressable key={index} onPress={() => setClickedCheese(c)}>
              <MainIngredientCard key={index} props={c} clickedCheese={clickedCheese} />
            </Pressable>
          </View>
        ))}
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
