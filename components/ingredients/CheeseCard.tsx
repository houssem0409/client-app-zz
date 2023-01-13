import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  Image,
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
import { themeColors } from "../../utils/Theme/Colors";

import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
import SVGimage from "./../../assets/pizza.svg"
const CheeseCard = ({ props, clickedCheese , setPizzaQuantity , pizzaQuantity , composition , setComposition}: any) => {
  const [myQuantity , setMyQuantity] = useState(1)
  const [myCompo , setMyCompo] = useState(Object)
  console.log("clicked cheese insiide card ===>", clickedCheese);
   console.log("quantity =>" , pizzaQuantity);
   console.log("the quantity and the ingrediant object ===>" , clickedCheese , myQuantity );
   composition.push(clickedCheese , myQuantity )
   console.log("compo ===>" , myCompo);
   

   useEffect(()=> {
      setMyCompo(clickedCheese )
   }, [setMyQuantity])
  return (
    <View>
      <View style={styles.container}>
        <View
          style={[
            clickedCheese?.name == props?.name
              ? {
                  backgroundColor: themeColors.secondaryGray,
                  borderRadius: 5,
                  borderColor: themeColors.primaryGray,
                  borderStyle: "solid",
                  borderWidth: 4,
                }
              : { backgroundColor: themeColors.primaryGray },
            styles.wrapper,
          ]}
        >
          <View style={{ height: 40, marginLeft: 5 }}>
            <View>
              <Text style={{ fontWeight: "700", fontSize: 14 }}>
                {props?.name}
              </Text>
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ fontWeight: "400", color: "black", fontSize: 10 }}>
                {props?.weight}
              </Text>
              <Text style={{ fontWeight: "700", fontSize: 14 }}>
                {props?.price} dt
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.wrapperVide}>
      
        </View>
        <View style={styles.circle}>
          {props.name == "Gruyère" || props.name == "Brie de Meaux"   ?
          
          (

            <Image
                style={{ height: "100%", width: "100%" , resizeMode: "contain" , zIndex : 3 , alignSelf : "flex-end"}}
                source={require("./../../assets/cheese.png")}
              />
          ):
          null
          }
           {props.name == "Munster" || props.name == "Charolais"   ?
          
          (

            <Image
                style={{ height: "100%", width: "100%" , resizeMode: "contain" , zIndex : 3 , alignSelf : "flex-end"}}
                source={require("./../../assets/cheeseCarre.png")}
              />
          ):
          null
          }
             {props.name == "Pélardon" || props.name == "Bleu d'Auvergne"   ?
          
          (

            <Image
                style={{ height: "100%", width: "100%" , resizeMode: "contain" , zIndex : 3 , alignSelf : "flex-end"}}
                source={require("./../../assets/CheeseRapee.png")}
              />
          ):
          null
          }

            
        </View>
        {clickedCheese?.name == props?.name && (
          <View
            style={{
              height: windowHeight * 0.12,
              width: "100%",
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-end",
              justifyContent: "space-evenly",
            }}
          >
            <Pressable
              style={{
                height: 20,
                width: 20,
                backgroundColor: themeColors.primaryColor,
                borderRadius: 10,
              }}
              onPress={() => {
                const newQuantity= myQuantity - 1
                setMyQuantity(newQuantity)
                 console.log("new Quantity ==>" , myQuantity );
                 
            }}
            >
              <Text style={{ alignSelf: "center", fontWeight: "700" }}>-</Text>
            </Pressable>
            <Text style={{ fontWeight: "700" }}>{myQuantity}</Text>
            <Pressable
              style={{
                height: 20,
                width: 20,
                backgroundColor: themeColors.primaryColor,
                borderRadius: 10,
              }}
              onPress={() => {
                setMyQuantity((myQuantity) => myQuantity + 1)
                 
            }}
            >
              <Text style={{ alignSelf: "center", fontWeight: "700" }}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: windowHeight * 0.24,
    width: windowWidth * 0.3,
    marginLeft: 15,
    marginRight: 6,
    zIndex : 1
  },
  wrapperVide: {
    height: windowHeight * 0.02,
    width: windowWidth * 0.3,
    backgroundColor: "white",
    position: "absolute",
    zIndex : 2,
    justifyContent : "flex-start"
  },
  wrapper: {
    height: windowHeight * 0.14,
    width: windowWidth * 0.3,
    alignSelf: "center",
    position: "absolute",
    borderRadius: windowHeight * 0.02,
    display: "flex",
    justifyContent: "flex-end",
  },
  circle: {
    height: windowHeight * 0.08,
    width: windowWidth * 0.12,
    backgroundColor: "white",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: windowHeight * 0.035,
    zIndex : 2
  },
});
export default CheeseCard;
