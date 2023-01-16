import { NavigationContext } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
  Button,
  Image,
  Pressable,
} from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import PannierHeader from "../components/headers/PannierHeader";
import IconPhone from "react-native-vector-icons/Feather";
import IconMessage from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../utils/Theme/Colors";

export const OrderTrackingScreen = () => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <PannierHeader />
      </View>
      <View style={styles.OrderStatusWrapper}>
        <View style={styles.OrderTrackingView}>
          <Text style={styles.OrderTrackingText}>Order Tracking</Text>
        </View>
        <View style={styles.OrderStatusView}>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusCircleActive}></View>
              <Text style={styles.OrderStatusActiveTimeText}>12:30</Text>
            </View>
            <View>
              <Text style={styles.OrderStatusActiveDescription}>
                Order Placed
              </Text>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <Text>Order is accepted</Text>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <Text>Order is being prepared</Text>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <Text>Ready to delivery</Text>
            </View>
          </View>
          <View style={styles.OrderStatusLine}>
            <View style={styles.OrderStatusTimeCircleWrapper}>
              <View style={styles.OrderStatusInactiveCircle}></View>
              <Text style={styles.OrderStatusActiveTimeText}></Text>
            </View>
            <View>
              <Text>Picked up by the delivery agent</Text>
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
        <Pressable style={styles.CancelOrderBtn}>
          <Text style={styles.CancelOrderText}>Annuler l'ordre </Text>
        </Pressable>
      </View>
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
  },
  CancelOrderText: {
    color: "white",
    alignSelf: "center",
    fontSize: 18,
    fontWeight: "700",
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
