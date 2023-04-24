import { NavigationContext } from "@react-navigation/native";
import React, { useContext } from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";

const Authorization = () => (props) => {
    const navigation: any = React.useContext(NavigationContext);

  const state = useSelector(
    (state: Storage) => state.entities.accountStatus.Status
  );
  
  if(Boolean(state) ){
    navigation.navigate("Home")   
  }else{

    navigation.navigate("Login")   

  }
};

export default Authorization;
