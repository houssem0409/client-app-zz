import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/Entypo";
import IconMoney from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

const PannierHeader = (props: any) => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={styles.container}>
      <Pressable
      testID="open-drawer-test-id-p"
        onPress={() => navigation.openDrawer()}
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <Icon style={{ width: "100%" }} name="menu" size={28} color="black" />
      </Pressable>

      <View style={styles.card}>
        <IconMoney name="money-check" size={20} color="black" />
        <Pressable testID="nav-toWallet-test-id" onPress={() => navigation.navigate("RootWallet")}>
          
        <AppText fontSize={10} fontWeight={700} style={styles.WalletTotalText}>
          4.700 Dt
        </AppText>
        </Pressable>
      </View>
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
    backgroundColor: themeColors.primaryColor,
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
    fontWeight: "700",
    marginLeft: 3,
  },
  WalletTotalText: {
    fontSize: 10,
    lineHeight: 16,
    marginLeft: 25,
  },
});
export default PannierHeader;
