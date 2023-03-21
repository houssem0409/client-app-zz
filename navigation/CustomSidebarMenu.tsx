import React from "react";
import { SafeAreaView, StyleSheet, Image } from "react-native";

import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";

const CustomSidebarMenu = (props: any) => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Image
        source={require("./../assets/PizzaFactoryLogo.png")}
        style={styles.Logo}
      />
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
        <DrawerItem
          label="Déconnexion"
          allowFontScaling={true}
          onPress={() => {
            deleteFromSecureStorage("token");
            deleteFromSecureStorage("publicKey");
            deleteFromSecureStorage("privateKey");
            deleteFromSecureStorage("accountStatus");
            deleteFromSecureStorage("phoneNumber");

          }}
        />
      </DrawerContentScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  sideMenuProfileIcon: {
    resizeMode: "center",
    width: 100,
    height: 100,
    borderRadius: 100 / 2,
    alignSelf: "center",
  },
  iconStyle: {
    width: 15,
    height: 15,
    marginHorizontal: 5,
  },
  customItem: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 120,
    width: 120,
    resizeMode: "contain",
  },
});

export default CustomSidebarMenu;
