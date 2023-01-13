import React from "react";
import { Keyboard, KeyboardAvoidingView, StyleSheet, Text, TextInput, Touchable, TouchableOpacity, View, Button, Image } from 'react-native';
import ConfirmCode from "../components/ConfirmCode";
import { themeColors } from "../utils/Theme/Colors";


export const VerficationCodeScreen = ({ navigation  } : any) => {


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.ViewLogo}>
          <Image
            style={styles.Logo}
            source={require('./../assets/PizzaFactoryLogo.png')}
          />
        </View>
      </View>
      <View style={styles.boddy}>
        <View style={styles.viewtext}>
          <Text style={styles.textenter}>Entrer le code de vérification</Text>
        </View>
        <View style={styles.viewinput}>
       
          <ConfirmCode navigation={navigation}/>


        </View>
      </View>
      <View style={styles.footer}>
        <View style={styles.viewpolicy}>
          <View style={{ borderBottomColor: '#A2A2A2', borderBottomWidth: 2, }} />
          <View style={styles.policy}>
            <Text>Terms of use</Text>
            <Text>Privacy Policy</Text>
          </View>

        </View>

      </View>



    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    height: "100%"


  },
  header: {
    width: '100%',
    height: "33%"

  },
  boddy: {
    width: '100%',
    height: "34%",

  },
  footer: {
    width: '100%',
    height: "33%",
    justifyContent : "flex-end"


  },
  ViewLogo: {
    justifyContent: "flex-end",
    alignSelf: "center",
    height: 180,
    width: 180,
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 180,
    width: 180,
    resizeMode: "contain"

  },
  viewtext: {
    display: "flex",
    height: "50%",
    justifyContent: "center",
    alignItems: "center"


  },
  viewinput: {
    display: "flex",
    flexDirection: "row",
    height: "50%",
    alignItems: "center",
    justifyContent: "space-evenly"

  },
  textinput: {
    height: 60,
    width: 50,
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 5,
    borderColor: "#a1a1a1"

  },
  policy: {
    height: 30,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 12
  },
  viewpolicy : {
  },
  textenter : {
    fontSize : 16,
  }


});