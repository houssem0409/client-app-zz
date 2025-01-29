import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons"; // Requires @expo/vector-icons or react-native-vector-icons

const StoreClosedInfo = ({ close, message }: any) => {
  return (
    <View style={styles.heightContainer}>
      <View style={styles.modalContainer}>
        <View style={styles.infoContainer}>
          <Ionicons
            name="information-circle-outline"
            size={30}
            color="#2BA84A"
          />
          <Text style={styles.infoTitle}>Info</Text>
        </View>
        <Text style={styles.mainText}>{message}</Text>

        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => close(false)}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heightContainer: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: "20%",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    width : "90%",
    height : "22%",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-around",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginHorizontal: 20,
    
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2BA84A",
    marginLeft: 8,
  },
  mainText: {
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  subText: {
    fontSize: 14,
    color: "#6B6B6B",
    textAlign: "center",
    marginBottom: 20,
  },
  time: {
    fontWeight: "700",
    color: "#000000",
  },
  closeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#A9A9A9",
  },
});

export default StoreClosedInfo;
