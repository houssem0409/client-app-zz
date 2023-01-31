import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import CardCommande from "../components/CardCommande";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";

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
const data = [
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
    <View style={styles.container}>
      <Pressable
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
        <View>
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

        <View style={{height : "20%"}}>
          <CardCommande onTheWay={true} order={onTheWayOrder} />
        </View>

        <View style={styles.HistoriqueText}>
          <AppText fontSize={12} fontWeight={400}>
            Historique
          </AppText>
        </View>
        <View style={{height : "80%"}}>

        <ScrollView>
          {data.map((od, index) => (
            <View key={index}>
              <View
                style={{
                  width: "90%",
                  backgroundColor: "#707070",
                  borderRadius: 0.4,
                  borderStyle: "solid",
                  borderColor: "#707070",
                  borderWidth: 0.4,
                  alignSelf: "center",
                }}
              ></View>

              <CardCommande onTheWay={false} order={od} />
            </View>
          ))}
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
    marginTop: 10,
  },
});
