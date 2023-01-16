import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { themeColors } from "../utils/Theme/Colors";

const CardCommande = ({onTheWay , order} : any) => {
  return (
    <View style={[onTheWay ? {    backgroundColor: themeColors.secondaryColor,
    borderRadius : 9,
    borderWidth : 2 ,
    borderStyle : "solid",
    borderColor : themeColors.primaryColor} : {backgroundColor: "white"},styles.wrapperView]}>
      <View style={styles.dateView}>
        <Text style={styles.highSizeText}>{order?.day}</Text>
        <Text style={styles.highSizeText}>{order?.month}</Text>
      </View>
      <View>
        <Text style={styles.highSizeText}>{order?.order?.quantity} x Pizza {order?.order?.pizzaSize} cm</Text>
        <Text style={styles.smallText}>{order?.order?.ingrediants?.map((ing : any , index : any) => (
            <Text key={index}>{ing} , </Text>
    
        ))}</Text>
        <Text style={styles.smallText}>N452 Rue Cote d'Azure -</Text>
        <Text style={styles.smallText}>Sahloul 4000 -Sousse Sahloul</Text>
      </View>
      <View style={styles.viewSolde}>
        <Text style={styles.highSizeText}>{order?.total}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapperView: {
    display: "flex",
    flexDirection: "row",
    height: 107,
    width: "95%",
    alignSelf: "center",
    justifyContent: "space-evenly",
    alignItems: "center",

  },
  dateView: { height: "100%", justifyContent: "flex-start", marginTop: 32 },
  viewSolde: { height: "100%", justifyContent: "flex-start", marginTop: 35 },
  highSizeText : {
    fontSize : 18,
    fontWeight : "700"
  },
  smallText : {
    fontSize : 12,
    fontWeight : "400"
  }
});
export default CardCommande;
