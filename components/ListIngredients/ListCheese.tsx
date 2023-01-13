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
import { themeColors } from "../../utils/Theme/Colors";


const ListCheese = ({ setClickedCheese, clickedCheese , composition , setComposition }: any) => {
  const [pizzaQuantity , setPizzaQuantity] = useState(1)


  const list = [
    { name: "Gruyère", weight: "200gr", price: 7 },
    { name: "Munster", weight: "200gr", price: 8  },
    { name: "Pélardon", weight: "200gr", price: 4 },
    { name: "Brie de Meaux", weight: "200gr", price: 5 },
    { name: "Charolais", weight: "200gr", price: 4  },
    { name: "Bleu d'Auvergne", weight: "200gr", price: 2 },
  ];
  const scrollView = useRef();

  console.log("the quantity",pizzaQuantity);
  console.log("composition ======***********----------->" , composition);

  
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
            <Pressable key={index} onPress={() => { 
              setClickedCheese(c) 
            }}>
              <CheeseCard key={index} props={c} clickedCheese={clickedCheese} setPizzaQuantity={setPizzaQuantity}  pizzaQuantity={pizzaQuantity} composition={composition} setComposition={setComposition}/>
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
export default ListCheese;
