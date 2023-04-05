import { NavigationContext } from "@react-navigation/native";
import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

import IconPhone from "react-native-vector-icons/Feather";
import IconMessage from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../../utils/Theme/Colors";
import { Linking } from "react-native";



const ContactWrapperCard = () => {
  const navigation: any = React.useContext(NavigationContext);
  const phoneNumber = "58621294";
  const message = "Hello pizzaie"
  const handleCall = () => {
    Linking.openURL(`tel:${phoneNumber}`);
  };
  const handleMessaging = () => {
    Linking.openURL(`sms:${phoneNumber}&body=${message}`);
  };
  return (
    <View
      testID="Conatct-wrapper-container-test-id"
      style={{ width: "100%", alignSelf: "center", alignItems: "center" }}
    >
      <Pressable style={styles.ContactDeliveryBtn}>
        <View style={{ width: "70%" }}>
          <Text style={styles.ContactText}>Contact the delivery agent</Text>
        </View>
        <View style={styles.IconsWrapper}>
          <Pressable onPress={() => handleCall()}>
            <IconPhone name="phone" size={24} />
          </Pressable>

          <Pressable onPress={() => handleMessaging()}>
            <IconMessage name="message-text-outline" size={24} />
          </Pressable>
        </View>
      </Pressable>
      <Pressable style={styles.ContactDeliveryBtn}>
        <View style={{ width: "70%" }}>
          <Text style={styles.ContactText}>Contact us</Text>
        </View>
        <View style={styles.IconsWrapper}>
          <Pressable onPress={() => handleCall()}>
            <IconPhone name="phone" size={24} />
          </Pressable>

          <Pressable onPress={() => handleMessaging()}>
            <IconMessage name="message-text-outline" size={24} />
          </Pressable>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  ContactDeliveryBtn: {
    height: "30%",
    width: "90%",
    backgroundColor: themeColors.ingrediantCompositionColor,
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
