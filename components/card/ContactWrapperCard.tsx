import { NavigationContext } from "@react-navigation/native";
import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

import IconPhone from "react-native-vector-icons/Feather";
import IconMessage from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../../utils/Theme/Colors";
import OrderStatusWrapperCard from "./OrderStatusWrapperCard";

const ContactWrapperCard = () => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <>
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
    </>
  );
};

const styles = StyleSheet.create({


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

export default ContactWrapperCard;
