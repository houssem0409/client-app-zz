import { NavigationContext } from "@react-navigation/native";
import React, { useState } from "react";
import { View, StyleSheet, Text, Image } from "react-native";
import ProfileForm from "../components/Profile/ProfileForm";

function RegisterScreen() {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View testID="Register-screen-container-test-id" style={styles.container}>
      <View style={styles.header}>
        <View>
          <Image
            style={styles.Logo}
            source={require("./../assets/PizzaFactoryLogo.png")}
          />
        </View>
        <View style={styles.textview}>
          <Text style={styles.text}>Passer</Text>
        </View>
      </View>
      <View style={styles.boddy}>
        <ProfileForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff",
  },
  header: {
    height: "20%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  boddy: {
    height: "80%",
    width: "100%",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 80,
    width: 80,
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  textview: {
    display: "flex",
    justifyContent: "flex-start",
    alignSelf: "center",
    marginRight: 15,
  },
  text: {
    fontSize: 14,
    alignSelf: "flex-end",
  },
});

export default RegisterScreen;
