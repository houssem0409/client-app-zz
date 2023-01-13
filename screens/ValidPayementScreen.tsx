
import { NavigationContext } from "@react-navigation/native";
import React, { useState , useEffect } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
  Button,
  Image,
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";



export const ValidPayementScreen = () => {
    const navigation : any = React.useContext(NavigationContext);


    useEffect(() => {
        setTimeout(() => {
          navigation.navigate("OrderAccepted")
        } , 3000)

    }, [])
    return (
        <View style={{height : "100%" , width : "100%" , justifyContent : "center" , alignItems : "center"}}>
        <Icon name="checkcircle" size={68} color={themeColors.validPayement}/>
        <Text style={{fontSize : 18 , fontWeight : "700" , lineHeight : 24 }}>Payement effectué</Text>
        <Text style={{fontSize : 18 , fontWeight : "700" , lineHeight : 24 }}>avec succès</Text>

      </View>
    )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      height: "100%",
      width: "100%",
    },
})  