import { NavigationContext } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import AppText from "../components/Buttons/AppText";
import { themeColors } from "../utils/Theme/Colors";

export const ValidPayementScreen = () => {
  const navigation: any = React.useContext(NavigationContext);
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
      <AppText fontSize={18} fontWeight={700}>
        Payement effectué
      </AppText>
      <AppText fontSize={24} fontWeight={700}>
        avec succès
      </AppText>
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
