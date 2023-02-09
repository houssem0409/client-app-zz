// Custom Navigation Drawer / Sidebar with Image and Icon in Menu Options
// https://aboutreact.com/custom-navigation-drawer-sidebar-with-image-and-icon-in-menu-options/

import React from "react";
import {
  SafeAreaView,
  View,
  StyleSheet,
  Image,
  Text,
  Linking,
} from "react-native";

import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";
import { themeColors } from "../utils/Theme/Colors";
import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";


const CustomSidebarMenu = (props: any) => {


  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/*Top Large Image */}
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
