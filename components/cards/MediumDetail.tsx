import React from "react";
import { View, StyleSheet, Text, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons"; // or react-native-vector-icons if not using Expo
import AppText from "../Buttons/AppText";

const MediumDetail: React.FC<any> = () => {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Text style={styles.circleText}>M</Text>
      </View>
      <AppText style={styles.text}>Other Sizes Soon</AppText>
      <MaterialIcons name="campaign" size={24} color="#2BA24C" style={styles.icon} />
    </View>
  );
};

export default MediumDetail;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF7E8", // Light background color
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FEC854",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  circleText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },
  text: {
    flex: 1,
    fontSize: 12,
    color: "#2BA24C", // Green color for the text
    fontWeight: "bold",
  },
  icon: {
    marginLeft: 10,
  },
});
