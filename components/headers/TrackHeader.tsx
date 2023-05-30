import {  Pressable, View } from "react-native";
import AppText from "../Buttons/AppText";

import Icon from "react-native-vector-icons/Entypo";
import React from "react";
import { NavigationContext } from "@react-navigation/native";

const TrackHeader = ({ title, fromWhere }: any) => {
  const navigation: any = React.useContext(NavigationContext);


  const backPress = () => {
    if (fromWhere == "Panier") {
      navigation.navigate("RootPizzaCycle", { screen: "Home" });
    } else{
        navigation.goBack()
    }
  };
  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        paddingHorizontal: 5,
        borderBottomColor: "#F3F3F3",
        borderBottomWidth: 0.2,
      }}
    >
      <Pressable
        testID="Profile-screen-btn-goBack-test-id"
        style={{
          height: "100%",
          width: "100%",
          justifyContent: "center",
          flex: 0.5,
        }}
        onPress={() => backPress()}
      >
        <Icon name="chevron-left" size={24} />
      </Pressable>
      <View
        style={{
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          flex: 2,
        }}
      >
        <AppText fontSize={18} style={{ lineHeight: 27, textAlign: "center" }}>
          {title}
        </AppText>
      </View>
      <View style={{ flex: 0.5 }}></View>
    </View>
  );
};


export default TrackHeader;
