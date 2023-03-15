import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import ListCommandesHistorique from "../components/ListCommandesHistorique";
import ListCommandesOnTheWay from "../components/ListCommandesOnTheWay";
import {
  getOrderDeliveredByLimit,
  getOrderNotAssignedByLimit,
  getOrders,
} from "../services/Order.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";

export const CommandesScreen = ({ navigation }: any) => {
  const [allOrders, setAllOrders] = useState([]);
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const getAllNotAsseignedOrder = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderNotAssignedByLimit(phone, 50, 1, token)
      .then((response) => {
        if (response.success) {
          setOnTheWayOrders((onTheWayOrders) => response.content.orders);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(true);
      });
  };

  const getAllDeliveredOrder = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderDeliveredByLimit(phone, 50, 1, token)
      .then((response) => {
        if (response.success) {
          setHistoryOrders((historyOrders) => response.content.orders);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(true);
      });
  };

  useEffect(() => {
    getAllNotAsseignedOrder();
    getAllDeliveredOrder();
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
      <ScrollView showsVerticalScrollIndicator={false}>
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

          {onTheWayOrders.length > 0 ? (
            <View testID="commandes-screen-on-the-way-component-test-id">
              <ListCommandesOnTheWay data={onTheWayOrders} />
            </View>
          ) : (
            <View
              style={{
                height: 100,
                width: "100%",
                alignSelf: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ textAlign: "center" }}>No data found </Text>
            </View>
          )}

          <View
            testID="commandes-screen-historique-head-test-id"
            style={styles.HistoriqueText}
          >
            <AppText fontSize={12} fontWeight={400}>
              Historique
            </AppText>
          </View>
          {historyOrders.length > 0 ? (
            <View testID="commandes-screen-historique-components-test-id">
              <ListCommandesHistorique data={historyOrders} />
            </View>
          ) : (
            <View
              style={{
                height: 100,
                width: "100%",
                alignSelf: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ textAlign: "center" }}>No data found </Text>
            </View>
          )}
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
