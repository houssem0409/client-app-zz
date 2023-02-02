import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import CardCommande from "../components/CardCommande";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import ListCommandesHistorique from "../components/ListCommandesHistorique";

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
];

export const CommandesScreen = ({ navigation }: any) => {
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
      <View
        style={{
          height: "100%",
          width: "100%",
          marginTop: "5%",
          paddingBottom: 15,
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

        <View testID="commandes-screen-on-the-way-component-test-id" style={{ height: "20%" }}>
          <CardCommande onTheWay={true} order={onTheWayOrder} />
        </View>

        <View testID="commandes-screen-historique-head-test-id" style={styles.HistoriqueText}>
          <AppText fontSize={12} fontWeight={400}>
            Historique
          </AppText>
        </View>
        <View testID="commandes-screen-historique-components-test-id" style={{ height: "80%" }}>
          <ScrollView>
            <ListCommandesHistorique data={data} />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    paddingBottom: "60%",
  },
  HistoriqueText: {
    fontSize: 12,
    fontWeight: "400",
    alignSelf: "center",
    marginBottom: 10,
    marginTop: 30,
  },
});
