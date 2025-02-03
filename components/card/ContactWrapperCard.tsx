import React, { useEffect, useState } from "react";
import { Pressable, View, StyleSheet } from "react-native";
import IconCall from "react-native-vector-icons/Ionicons";

import { Linking } from "react-native";
import socket from "../../utils/socket/socket";
import { useSelector } from "react-redux";
import { getOrderById } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import AppText from "../Buttons/AppText";
import { themeColors } from "../../utils/Theme/Colors";
import envconf from "../../envConf";

const ContactWrapperCard = ({ selectedCall, setSelectedCall }: any) => {
  const [deliveredByNumber, setDeliveredBy] = useState("");
  const handleCallDeliveryAgent = () => {
    Linking.openURL(`tel:${deliveredByNumber}`);
  };
  const handleCallStore = () => {
    Linking.openURL(`tel:${envconf?.EXPO_PUBLIC_PIZZAIE_CONTACT}`);
  };

  const state = useSelector(
    (state: Storage) => state?.entities?.invoiceSlice?.product?.order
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
        console.log("error ----------", error);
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
    <View style={styles.contactWrapperContainer}>
      {selectedCall ? (
        <Pressable
          style={[
            Boolean(deliveredByNumber)
              ? {
                  backgroundColor: themeColors.btnGreen,
                }
              : {
                  backgroundColor: "#e2e2e2",
                },
            styles.btnStyle,
          ]}
          disabled={Boolean(deliveredByNumber) ? false : true}
          onPress={() => handleCallDeliveryAgent()}
        >
          <AppText color="#fff">Livreur</AppText>
        </Pressable>
      ) : (
        <></>
      )}
      {selectedCall ? (
        <Pressable
          style={styles.btnSupportStyle}
          disabled={Boolean(state?.Order?.Store?.phoneNumber) ? false : true}
          onPress={() => handleCallStore()}
        >
          <AppText color="#fff">Support</AppText>
        </Pressable>
      ) : (
        <></>
      )}
      <Pressable
        style={[
          selectedCall
            ? {
                backgroundColor: "#fff",
                shadowColor: themeColors.btnGreen,
              }
            : {
                backgroundColor: themeColors.btnGreen,
                shadowColor: themeColors.btnGreen,
              },
          styles.callBtn,
        ]}
        onPress={() => setSelectedCall(!selectedCall)}
      >
        <IconCall
          name="call"
          size={30}
          color={selectedCall ? themeColors.btnGreen : "#fff"}
        />
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
  contactWrapperContainer: {
    width: "30%",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    zIndex: 2,
    right: 0,
    bottom: "5%",
  },
  btnStyle: {
    height: 60,
    width: 120,
    shadowColor: themeColors.btnGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.44,
    shadowRadius: 4,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
    borderStyle: "solid",
    right: 20,
    marginVertical: 10,
  },
  btnSupportStyle: {
    height: 60,
    width: 120,
    shadowColor: themeColors.btnGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.44,
    shadowRadius: 4,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: themeColors.btnGreen,
    borderRadius: 500,
    borderStyle: "solid",
    right: 20,
    marginVertical: 10,
  },
  callBtn: {
    height: 60,
    width: 60,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.44,
    shadowRadius: 4,
    elevation: 4,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
    borderStyle: "solid",
  },
});

export default ContactWrapperCard;
