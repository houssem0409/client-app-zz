import { NavigationContext } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import AppText from "../components/Buttons/AppText";
import { themeColors } from "../utils/Theme/Colors";

export const ValidPayementScreen = ({ route }) => {
  const navigation: any = React.useContext(NavigationContext);

  const mode = route?.params;
  console.log("mode ===>", mode);

  useEffect(() => {
    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      navigation.navigate("OrderAccepted");
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View
      testID="ValidPayement-container-test-id"
      style={{
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Icon name="checkcircle" size={68} color={themeColors.validPayement} />
      {mode ? (
        <AppText fontSize={18} fontWeight={700}>
          Order Placed successfuly 
        </AppText>
      ) : (
        <AppText fontSize={18} fontWeight={700}>
          Payement effectué avec succès

        </AppText>
      )}
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },
});
