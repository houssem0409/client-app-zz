import React, { useState } from "react";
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
import ConfirmCode from "../components/ConfirmCode";
import Icon from "react-native-vector-icons/AntDesign";
import CardCommande from "../components/CardCommande";
import { ScrollView } from "react-native-gesture-handler";
import { themeColors } from "../utils/Theme/Colors";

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
        }}
        onPress={() => navigation.navigate("tabnav")}
      >
        <Icon name="left" size={20} color="black" />
      </Pressable>
      <View style={{ height: "100%", width: "100%", marginTop: "5%" }}>
        <Text style={{ alignSelf: "center", fontSize: 22 }}>Commandes</Text>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "400",
            alignSelf: "center",
            marginBottom: 10,
            marginTop: 10,
          }}
        >
          on the way
        </Text>
        <CardCommande onTheWay={true} order={onTheWayOrder} />
        <Text
          style={{
            fontSize: 12,
            fontWeight: "400",
            alignSelf: "center",
            marginTop: 20,
          }}
        >
          Historique
        </Text>
        <ScrollView>
          {data.map((od, index) => (
            <View key={index}>
              <View
                style={{
                  height: 0,
                  width: "90%",
                  backgroundColor: "#707070",
                  borderRadius: 0.4,
                  borderStyle: "solid",
                  borderColor: "#707070",
                  borderWidth: 0.4,
                  alignSelf: "center",
                  marginTop: 20,
                }}
              ></View>

              <CardCommande onTheWay={false} order={od} />
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
  },
});
