import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Pressable,
} from "react-native";
import {
  Formik,
  FormikHelpers,
  FormikProps,
  Form,
  Field,
  FieldProps,
} from "formik";
import { themeColors } from "../../utils/Theme/Colors";


const NextButton = ({ navigation, state, setState }: any) => {
  const nextBtnClick = () => {
    if (state == "size") {
      navigation.navigate("PizzaTopping");
    } else if (state == "Topping") {
      navigation.navigate("PizzaOrder");
    }
  };
  console.log("state ", state);

  return (
    <>
      <View
        style={{ height: "8%", justifyContent: "space-evenly", marginTop: 20 }}
      >
        <Pressable style={styles.nextbtn} onPress={() => nextBtnClick()}>
          <Text style={styles.textnextbtn}>Suivant</Text>
        </Pressable>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
  textnextbtn: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
  },
});
export default NextButton;
