import { NavigationContext } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import PannierHeader from "../components/headers/PannierHeader";
import IconPhone from "react-native-vector-icons/Feather";
import IconMessage from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import Footer from "../components/footer/Footer";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

export const OrderTrackingScreen = () => {
  const navigation: any = React.useContext(NavigationContext);
  const { setSellingType, sellingType, userData, setUserData , selectedTab , setSelectedTab} =
  React.useContext(TodoContext) as TodoContextType;

  return (
    <View style={{flex : 1 , backgroundColor : "white"}}>

    <View style={styles.container}>
      <View style={styles.header}>
        <PannierHeader />
      </View>
      <View style={styles.OrderStatusWrapper}>
        <View style={styles.OrderTrackingView}>
          <AppText fontSize={22} fontWeight={700} style={styles.OrderTrackingText}>Order Tracking</AppText>
        </View>
        <View style={styles.OrderStatusView}>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusCircleActive}></View>
              <Text style={styles.OrderStatusActiveTimeText}>12:30</Text>
            </View>
            <View>
              <AppText fontSize={16} fontWeight={700} style={styles.OrderStatusActiveDescription}>
                Order Placed
              </AppText>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <AppText fontSize={16} fontWeight={400} >
                Order is Accepted
              </AppText>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>Order is being prepared</AppText>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>Ready to delivery</AppText>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <AppText fontSize={16} fontWeight={400}>Picked up by the delivery agent</AppText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.ContactWrapper}>
        <Pressable style={styles.ContactDeliveryBtn}>
          <Text style={styles.ContactText}>Contact the delivery agent</Text>
          <View style={styles.IconsWrapper}>
            <IconPhone name="phone" size={24} />
            <Pressable onPress={() => navigation.navigate("Chat")}>
              <IconMessage name="message-text-outline" size={24} />
            </Pressable>
          </View>
        </Pressable>
        <Pressable style={styles.ContactDeliveryBtn}>
          <Text style={styles.ContactText}>Contact us</Text>
          <View style={styles.IconsWrapper}>
            <IconPhone name="phone" size={24} />
            <Pressable onPress={() => navigation.navigate("Chat")}>
              <IconMessage name="message-text-outline" size={24} />
            </Pressable>
          </View>
        </Pressable>
      </View>
      <View style={styles.CancelOrderWrapper}>
        <AppButton
        style={styles.CancelOrderBtn}
        title="Annuler l'ordre"
        fontSize={18}
        fontWeigth={700}
        textColor="white"
        />
      
      </View>
    </View>
    <View style={{height : "10%" , backgroundColor : "white"}}>
        <Footer setSelectedTab={setSelectedTab}/>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  OrderStatusWrapper: { height: "50%", width: "100%" },
  OrderTrackingView: {
    display: "flex",
    flexDirection: "row",
    marginLeft: "10%",
    marginTop: 10,
  },
  OrderTrackingText: { fontSize: 22, fontWeight: "700" },
  OrderStatusView: {
    height: "100%",
    width: "100%",
    paddingLeft: 10,
    marginTop: 30,
  },
  OrderStatusLine: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    marginTop: 10,
  },
  OrderStatusTimeCircleWrapper: {
    display: "flex",
    flexDirection: "row",
    width: "30%",
    justifyContent: "space-evenly",
  },
  OrderStatusCircleActive: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
    backgroundColor: themeColors.checkTracking,
  },
  OrderStatusActiveTimeText: { fontSize: 16, fontWeight: "700", width: "50%" },
  OrderStatusActiveDescription: { fontSize: 16, fontWeight: "700" },
  OrderStatusInactiveCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  CancelOrderWrapper: { height: "15%", width: "100%" },
  CancelOrderBtn: {
    height: 55,
    width: "90%",
    justifyContent: "center",
    alignSelf: "center",
    backgroundColor: themeColors.cancelOrder,
    borderRadius: 6,
    alignItems : "center"
  },
  CancelOrderText: {
    color: "white",
    alignSelf: "center",
    fontSize: 18,
  },
  ContactWrapper: {
    height: "25%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 6,
    justifyContent: "flex-start",
    alignItems: "center",
    display: "flex",
  },
  ContactDeliveryBtn: {
    height: "30%",
    width: "90%",
    backgroundColor: themeColors.secondaryColor,
    alignSelf: "center",
    borderRadius: 6,
    margin: 10,
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 10,
  },
  ContactText: { fontSize: 20, fontWeight: "700" },
  IconsWrapper: {
    height: "100%",
    width: "30%",
    justifyContent: "space-evenly",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
});
