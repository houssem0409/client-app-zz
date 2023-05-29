import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

import IconPhone from "react-native-vector-icons/Feather";
import IconMessage from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../../utils/Theme/Colors";
import { Linking } from "react-native";
import socket from "../../utils/socket/socket";
import { useSelector } from "react-redux";
import { getOrderById } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import AppText from "../Buttons/AppText";

const ContactWrapperCard = () => {
  const navigation: any = React.useContext(NavigationContext);
  const [deliveredByNumber, setDeliveredBy] = useState("");
  const phoneNumber = "58621294";
  const message = "Hello pizzaie";
  const handleCallDeliveryAgent = () => {
    Linking.openURL(`tel:${deliveredByNumber}`);
  };
  const handleCallStore = () => {
    Linking.openURL(`tel:${state.Order.Store.phoneNumber}`);
  };
  const handleMessaging = () => {
    Linking.openURL(`sms:${phoneNumber}&body=${message}`);
  };
  const state = useSelector(
    (state: Storage) => state.entities.invoiceSlice.product.order
  );

  const doGetOrderById = async () => {
    const token = await getFromSecureStorage("token");
    getOrderById(state?.Order?.id, token)
      .then((response) => {
        if (response.error) {
          return;
        }
        if (!response?.success) {
          return;
        }
        if (response?.success) {
          if (Boolean(response?.content?.order?.deliveredBy)) {
            setDeliveredBy(response?.content?.order?.deliveredBy);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    socket.on("orderUpdate", (data) => {
      if (state?.Order?.id == data?.id) {
        if (Boolean(data?.deliveredBy)) {
          setDeliveredBy(data?.deliveredBy);
        }
      }
    });
    doGetOrderById();
  }, [deliveredByNumber]);

  return (
    <View
      testID="Conatct-wrapper-container-test-id"
      style={{
        width: "100%",
        height: "100%",
        alignSelf: "center",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
    >
      <Pressable
        style={[
          Boolean(deliveredByNumber)
            ? { backgroundColor: "#E1F2EE" }
            : { backgroundColor: "#E1F2EE", opacity: 0.3 },
          styles.ContactDeliveryBtn,
        ]}
      >
        <View style={{ width: "70%" }}>
          <AppText
            color="#000000"
            fontSize={16}
            fontWeight={600}
            style={{ lineHeight: 24 }}
          >
            Contactez le livreur
          </AppText>
        </View>
        <View style={styles.IconsWrapper}>
          <Pressable
            disabled={Boolean(deliveredByNumber) ? false : true}
            onPress={() => handleCallDeliveryAgent()}
          >
            <IconPhone
              name="phone"
              size={24}
              color={Boolean(deliveredByNumber) ? "green" : "green"}
            />
          </Pressable>
        </View>
      </Pressable>
      <Pressable style={styles.ContactSupportBtn}>
        <View style={{ width: "80%" }}>
          <AppText
            color="#000000"
            fontSize={16}
            fontWeight={600}
            style={{ lineHeight: 24 }}
          >
            Contactez le support Pizzaïe
          </AppText>
        </View>
        <View style={styles.IconsWrapper}>
          <Pressable
            disabled={Boolean(state?.Order?.Store?.phoneNumber) ? false : true}
            onPress={() => handleCallStore()}
          >
            <IconPhone name="phone" size={24} color="green" />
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
    alignSelf: "center",
    borderRadius: 6,
    margin: 10,
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 10,
  },
  ContactSupportBtn: {
    height: "30%",
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#E1F2EE",
    borderRadius: 6,
    margin: 10,
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 10,
  },
  IconsWrapper: {
    height: "100%",
    width: "20%",
    justifyContent: "center",

    alignItems: "center",
  },
});

export default ContactWrapperCard;
