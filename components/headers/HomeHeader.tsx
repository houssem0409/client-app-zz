import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";

import Icon from "react-native-vector-icons/Entypo";
import IconCircle from "react-native-vector-icons/AntDesign";
import IconMoney from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";

const HomeHeader = (props: any) => {
  const { setSellingType, sellingType } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={styles.container}>
      <Pressable testID="open-drawer-test-id" onPress={() => navigation.openDrawer() } style={{alignItems : "center" , justifyContent: "center" , width: "30%"}}>

      <Icon style={{ width: "100%" }} name="menu" size={28} color="black" />
      </Pressable>

      <View style={[sellingType == "delivery" ? {     backgroundColor: themeColors.primaryColor} : {backgroundColor : themeColors.primaryViolet}, styles.total]}>
        <IconCircle name="codepen-circle" size={20} color="black" />
        <AppText fontSize={14} fontWeight={700} style={styles.totalText}>
          {props?.props?.price}.000 DT
        </AppText>
      </View>
      <Pressable
      testID="btn-wallet-test-id"
        style={styles.card}
        onPress={() => navigation.navigate("RootWallet")}
      >
        <IconMoney name="money-check" size={20} color="black" />

        <AppText fontSize={10} fontWeight={700} style={styles.WalletTotalText}>
          4.700 Dt
        </AppText>

      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
    width: "100%",
    padding: 5,
    marginTop: 10,
  },
  total: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 33,
    width: 119,
    borderRadius: 8,
  },
  card: {
    isplay: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    height: 33,
    width: "33%",
  },
  totalText: {
    fontSize: 14,
    lineHeight: 16,
    marginLeft: 3,
  },
  WalletTotalText: {
    fontSize: 10,
    lineHeight: 16,
    marginLeft: 25,
    
  },
});
export default HomeHeader;
