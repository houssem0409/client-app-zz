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


const ListLegume = ({ setClickedCheese, clickedCheese }: any) => {
  const list = [
    { name: "Poivre", weight: "200gr", price: 7 },
    { name: "Basilic", weight: "200gr", price: 8 },
    { name: "Champinion", weight: "200gr", price: 4 },
    { name: "Laitue", weight: "200gr", price: 5 },
    { name: "Carotte", weight: "200gr", price: 4 },
    { name: "Onion", weight: "200gr", price: 2 },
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
              <LegumeCard key={index} props={c} clickedCheese={clickedCheese} />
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
export default ListLegume;
