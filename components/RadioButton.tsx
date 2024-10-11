import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const RadioButton = ({ label, value, selected, onSelect }) => {
  return (
    <TouchableOpacity
      style={styles.radioButtonContainer}
      onPress={() => onSelect(value)}
    >
      <View
        style={[styles.radioButton, selected && styles.radioButtonSelected]}
      >
        {selected ? (
          <View
            style={{
              height: "90%",
              width: "90%",
              backgroundColor: "#159B7B",
              borderRadius: 500,
              borderColor: "#fff",
              borderWidth: 2,
            }}
          />
        ) : (
          <></>
        )}
      </View>
      <Text style={styles.radioButtonLabel}>{label}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  radioButtonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#757575",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioButtonSelected: {
    backgroundColor: "#159B7B",
    borderColor: "#159B7B",
  },
  radioButtonLabel: {
    fontSize: 16,
  },
});
export default RadioButton;
