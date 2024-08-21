import React from "react";
import { View, StyleSheet, Text, Pressable } from "react-native";
import MegaPhone from "react-native-vector-icons/Entypo";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import AppText from "../../Buttons/AppText";

const ComingSoonBox: React.FC<any> = ({ size }: any) => {
  return (
    <View style={styles.highContainer}>
      <View style={styles.container}>
        <MegaPhone
          name="megaphone"
          size={24}
          style={{ marginRight: 5 }}
          color={"#0A7D62"}
        />
        <Text style={styles.text}>Coming Soon</Text>
      </View>
      <Pressable testID="btn-pizza-size-20-test-id" style={styles.btnSizeSmall}>
        <View style={styles.sizeTextContainer}>
          <AppText fontWeight={600} fontSize={28}>
            {size == "small" ? 20 : 40} <AppText fontWeight={400}> cm</AppText>
          </AppText>
        </View>
        <View style={styles.priceContainer}>
          <AppText fontSize={12} fontWeight={400} style={styles.sizeText}>
            {size == "small" ? "Small" : "Large"}
          </AppText>
          <AppText fontSize={12} fontWeight={400} style={styles.sizeText}>
            {size == "small" ? "3 DT" : "5 DT"}
          </AppText>
        </View>
      </Pressable>
    </View>
  );
};

export default ComingSoonBox;

const styles = StyleSheet.create({
  highContainer: {
    position: "relative",
    height: "100%",
    width: "100%",
    borderRadius: 6,
  },
  container: {
    borderRadius: 6,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(247, 248, 249, 0.95)", // Light background color with 80% opacity
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
    paddingVertical: 20, // Adjust the padding as needed
  },
  btnSizeSmall: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: WINDOW_HEIGHT * 0.125,
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    borderStyle: "solid",
    zIndex: 1,
    paddingVertical: 10,
  },
  text: {
    fontSize: 18,
    color: "#0A7D62", // Green color for the text
    fontWeight: "bold",
  },
  sizeTextContainer: {
    height: "50%",
    width: "100%",
    alignSelf: "center",
    justifyContent: "flex-end",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 7,
  },
  sizeText: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 21,
  },
});
