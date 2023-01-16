import React, { useState } from 'react';
import {View , StyleSheet , Button , Text , TextInput , Image} from 'react-native';
import ProfileForm from '../components/ProfileForm';
import { themeColors } from "../utils/Theme/Colors";

function RegisterScreen({navigation} : any)  {

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
        <Image
            style={styles.Logo}
            source={require('./../assets/PizzaFactoryLogo.png')}
          />
        </View>
        <View style={styles.textview}>
          <Text style={styles.text}>Passer</Text>

        </View>

      </View>
      <View style={styles.boddy}>
        <ProfileForm navigation={navigation}/>

      </View>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height : "100%",
    width : "100%",
    backgroundColor : "#fff"
  },
  header : {
    height : "20%",
    width : "100%",
    display : 'flex',
    flexDirection : "row",
    justifyContent : "space-between"

  },
  boddy : {
    height : "80%",
    width : "100%",

  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 80,
    width: 80,
    resizeMode: "contain",
    marginTop : 25,
    marginLeft : 10

  },
  textview : {
    display : "flex",
    justifyContent : "flex-start",
    alignSelf : "center",
    marginRight : 15
  },
  text : {
    fontSize : 14,
    alignSelf : "flex-end"

  }

});

export default RegisterScreen;