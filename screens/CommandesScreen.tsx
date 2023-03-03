import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import CardCommande from "../components/CardCommande";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import ListCommandesHistorique from "../components/ListCommandesHistorique";
import ListCommandesOnTheWay from "../components/ListCommandesOnTheWay";
import { getOrders } from "../services/Order.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";
const onTheWayOrder = {
  day: "05",
  month: "Déc",
  order: {
    pizzaSize: "28",
    quantity: 2,
    ingrediants: ["thon", "peppreoni", "scalope"],
  },
  total: "16.200",
};
export const data = [
  {
    day: "26",
    month: "Nov",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "18",
    month: "oct",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "10",
    month: "sept",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "10",
    month: "sept",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "10",
    month: "sept",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "10",
    month: "sept",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
];
export const dataOnTheWay = [
  {
    day: "26",
    month: "Nov",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
  {
    day: "18",
    month: "oct",
    order: {
      pizzaSize: "28",
      quantity: 2,
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  },
];

export const CommandesScreen = ({ navigation }: any) => {
  const [allOrders, setAllOrders] = useState([]);
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);

  const getAllOwnOrder = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    getOrders(phone).then((response) => {
      console.log("response ====>",response.content.length);
      
      if (response.success) {
        // setAllOrders(response.content);
        setHistoryOrders(
          response.content.filter((order: any) => order?.Status == "delivered")
        );
        setOnTheWayOrders(
          response.content.filter((order: any) => order?.Status == "notAssigned")
        );
      }
    });
  };

  useEffect(() => {
    getAllOwnOrder();
  }, [isFocused]);

  return (
    <View testID="container-commandes-test-id" style={styles.container}>
      <Pressable
        testID="commandes-screen-go-back-btn-test-id"
        style={{
          height: "8%",
          width: "100%",
          justifyContent: "flex-end",
          marginLeft: 10,
          marginTop: 20,
        }}
        onPress={() => navigation.goBack()}
      >
        <Icon name="left" size={20} color="black" />
      </Pressable>
      <ScrollView>
        <View
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <View testID="commandes-screen-on-the-way-head-test-id">
            <AppText
              fontSize={22}
              fontWeight={700}
              style={{ alignSelf: "center" }}
            >
              Commandes
            </AppText>
            <View style={styles.HistoriqueText}>
              <AppText fontSize={12} fontWeight={400}>
                on the way
              </AppText>
            </View>
          </View>

          <View testID="commandes-screen-on-the-way-component-test-id">
            <ListCommandesOnTheWay data={onTheWayOrders} />
          </View>

          <View
            testID="commandes-screen-historique-head-test-id"
            style={styles.HistoriqueText}
          >
            <AppText fontSize={12} fontWeight={400}>
              Historique
            </AppText>
          </View>
          <View testID="commandes-screen-historique-components-test-id">
            <ListCommandesHistorique data={historyOrders} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
  },
  HistoriqueText: {
    fontSize: 12,
    fontWeight: "400",
    alignSelf: "center",
  },
});
