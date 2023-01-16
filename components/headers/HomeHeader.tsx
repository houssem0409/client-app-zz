import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  Image,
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
import Icon from "react-native-vector-icons/Entypo";
import IconCircle from "react-native-vector-icons/AntDesign";
import IconMoney from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";

const HomeHeader = ( props : any )  => {
  console.log(props);
  const navigation: any = React.useContext(NavigationContext);

  
  return (
    <View style={styles.container}>
      <Icon style={{width : "33%"}} name="menu" size={28} color="black" />

      <View style={styles.total}>
      <IconCircle name="codepen-circle" size={20} color="black" />
      <Text style={styles.totalText}>{props?.props?.price}.000 DT</Text>
      </View>
      <Pressable style={styles.card} onPress={() => navigation.navigate('RootWallet') }>
      <IconMoney  name="money-check" size={20} color="black" />

        <Text style={styles.totalText}>4.700 Dt</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex : 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
    width: "100%",
    padding : 5,
    marginTop : 10
  },
  total: {
    display : "flex",
    flexDirection : "row",
    justifyContent : "space-around",
    alignItems : "center",
    height: 33,
    width: 119,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 8,
    
  },
  card: {
    isplay : "flex",
    flexDirection : "row",
    justifyContent : "flex-end",
    alignItems : "center",
    height: 33,
    width: "33%",
  },
  totalText : {
    fontSize : 14,
    lineHeight : 16,
    fontWeight : "700",
    marginLeft : 3
  }
});
export default HomeHeader;
