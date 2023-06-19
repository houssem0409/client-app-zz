import React, { useEffect, useState } from "react";
import { Pressable, View, StyleSheet } from "react-native";
import IconCall from "react-native-vector-icons/Ionicons";

import IconPhone from "react-native-vector-icons/Feather";
import { Linking } from "react-native";
import socket from "../../utils/socket/socket";
import { useSelector } from "react-redux";
import { getOrderById } from "../../services/Order.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import AppText from "../Buttons/AppText";

const ContactWrapperCard = ({ selectedCall, setSelectedCall }: any) => {
  const [deliveredByNumber, setDeliveredBy] = useState("");
  const handleCallDeliveryAgent = () => {
    Linking.openURL(`tel:${deliveredByNumber}`);
  };
  const handleCallStore = () => {
    Linking.openURL(`tel:${state.Order.Store.phoneNumber}`);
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
      style={{
        width: "30%",
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        zIndex: 2,
        right: 0,
        bottom: "5%",
      }}
    >
      {selectedCall ? (
        <Pressable
          style={[
            Boolean(deliveredByNumber) ? {
              backgroundColor: "#159B7B",
            }: {
               backgroundColor : "#e2e2e2"
            },
            {
            height: 60,
            width: 120,
            shadowColor: "#159B7B",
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
          }]}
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
          style={{
            height: 60,
            width: 120,
            shadowColor: "#159B7B",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.44,
            shadowRadius: 4,
            elevation: 4,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#159B7B",
            borderRadius: 500,
            borderStyle: "solid",
            right: 20,
            marginVertical: 10,
          }}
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
                shadowColor: "#159B7B",
              }
            : {
                backgroundColor: "#159B7B",
                shadowColor: "#159B7B",
              },
          {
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
        ]}
        onPress={() => setSelectedCall(!selectedCall)}
      >
        <IconCall
          name="call"
          size={30}
          color={selectedCall ? "#159B7B" : "#fff"}
        />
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
