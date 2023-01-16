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
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import DefaultPizza from "./DefaultPizza";
import { themeColors } from "../utils/Theme/Colors";

const Facture = ({ setModalHidden, modalhidden , state , setState , setPrepare }: any) => {

  console.log("state value ===> " , state);
  
  return (
    <View
      style={[
        
        styles.container,
      ]}
    >
        <View style={{alignSelf : "flex-end"}}>
            <Pressable onPress={() => setModalHidden(false) }><Text>Fermer</Text></Pressable>
        </View>
     <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20 , marginTop : 25}}>
        <Text style={{fontSize : 22 , fontWeight : "700"}} >
           Facture n°1 
        </Text>
        <Pressable style={{display : "flex" , flexDirection : "row" , justifyContent : "flex-end" , width : "40%"  , alignItems : "center" }}>
            <Pressable>

            <Text style={{marginRight : 5}}>Télécharger</Text>
            </Pressable>
            <Icon name="angle-double-down"/>
        </Pressable>
     </View>
     <View style={{paddingTop : 30}}>
        <Text style={{marginLeft : 20}}>Pizza 28 cm</Text>
        <View style={{marginTop : 10}}>
            <Text style={{fontSize : 14 , fontWeight : "400" , marginLeft : 20 }}>Topping :</Text>
            <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20}}>
                <Text style={{fontSize : 18 , fontWeight : "400"}}>
                Thon
                </Text>
                <Text style={{fontSize : 20 , fontWeight : "400"}}>
                   5700
                </Text>
            </View>
            <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20}}>
                <Text style={{fontSize : 18 , fontWeight : "400"}}>
                Pepperoni
                </Text>
                <Text style={{fontSize : 20 , fontWeight : "400"}}>
                   2500
                </Text>
            </View>
        </View>
        <View style={{marginTop : 10}}>
            <Text style={{fontSize : 14 , fontWeight : "400" , marginLeft : 20 }}>Extra Topping :</Text>
            <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20}}>
                <Text style={{fontSize : 18 , fontWeight : "400"}}>
                Scalope
                </Text>
                <Text style={{fontSize : 20 , fontWeight : "400"}}>
                   8000
                </Text>
            </View>
            <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20}}>
                <Text style={{fontSize : 18 , fontWeight : "400"}}>
                Livraison
                </Text>
                <Text style={{fontSize : 20 , fontWeight : "400"}}>
                   3000
                </Text>
            </View>
           
        </View>
     </View>
        <View style={{height : 0 , width : "90%" , borderWidth : 1 , borderColor : "#e2e2e2" , borderStyle : "solid" , alignSelf : "center" , marginTop : 20}}></View>
        <View style={{display : "flex" , flexDirection : "row" , justifyContent : "space-between" , marginHorizontal : 20 , marginTop : 10}}>
            <Text style={{fontSize : 18 , fontWeight : "700" }}>Total</Text>
            <Text style={{fontSize : 18 , fontWeight : "700"}}>19.200</Text>
        </View>
      <View style={{paddingTop : 20 , height : "27%"  , width : "45%" , alignSelf : "center" }}>
      <Image
            style={{ height: "100%", width: "100%" , resizeMode: "contain"}}
            source={require("./../assets/QRcode.png")}
          />
     </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "30%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "90%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
    padding: 10,
  },
  closebtn: {
    height: 25,
    width: 25,
    backgroundColor: "yellow",
    justifyContent: "center",
    alignSelf: "flex-end",
    borderRadius: 12,
    alignItems: "center",
  },
  defaultpizzawrapper: { height: 100, width: "100%" },
  pizzaDetails: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginLeft: 20,
  },
  pizzaTitle: { fontSize: 16, fontWeight: "700" },
  ViewPizzaQuantity: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "30%",
  },
  moinsBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
  },
  plusBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
  },
  moinsBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  plusBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  descriptionText: { fontSize: 12, fontWeight: "400" },
  pizzaSelectSizePersonaliserView: {
    height: 50,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  smallMediumLargebtn: {
    height: 34,
    width: 117,
    backgroundColor: "#FFF8EF",
    marginLeft: 20,
    borderRadius: 22,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 5,
    paddingRight: 5,
  },
  smlText : { fontSize: 14, fontWeight: "700" },
  sizeSelector : {
    height: 37,
    width: 37,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    borderColor: "#FBDEB9",
    borderStyle: "solid",
    borderWidth: 1,
  },
  personaliserBtn : {
    height: 27,
    width: 94,
    backgroundColor: "#FFF8EF",
    marginRight: 25,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  personaliserText : { fontSize: 11, fontWeight: "700" },
  priceView : {
    height: 60,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  priceText : { fontWeight: "700", fontSize: 24, marginLeft: 25 },
  commanderBtn : {
    height: 48,
    width: 202,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  commanderText : { fontSize: 20, fontWeight: "700", lineHeight: 24 }
});
export default Facture;
