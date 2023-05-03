import React from "react";
import { Text, StyleSheet, View, Pressable } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import MapView from "react-native-maps";
import AppText from "../Buttons/AppText";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalPosition = ({ setModelHiddenAddress }: props) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  return (
    <View style={[styles.container]}>
      <View style={{ alignSelf: "flex-end" }}>
        <Pressable onPress={() => setModelHiddenAddress(false)}>
          <AppText>Fermer</AppText>
        </Pressable>
      </View>
      <View>
        <AppText
          testID="position-text-test-id"
          style={{ marginLeft: 10, marginBottom: 10 }}
        >
          Position
        </AppText>
        <View testID="map-wrapper-test-id" style={styles.mapWrapper}>
          <MapView style={styles.map} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "60%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "90%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
    padding: 10,
  },
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "100%",
    width: "100%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
});
export default ModalPosition;
