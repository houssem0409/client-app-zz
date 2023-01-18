import React, { useEffect, useState } from "react";
import {
  Text,
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import {
  Formik,

} from "formik";
import Icon from 'react-native-vector-icons/AntDesign';
import { themeColors } from "../../utils/Theme/Colors";
import AppTextInput from "../Buttons/AppTextInput";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";


const ProfileEditForm = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.formwrapper}>
        <Text style={styles.textTitle}>Informations de profile</Text>
        <Formik
          initialValues={{
            fullName: "",
            email: "",
            phoneNumber : "",
            address : ""
          }}
          onSubmit={(values) => console.log(values)}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View style={styles.viewform}>
              <AppTextInput
                textAlignVertical="center"
                placeholder="Nom et Prénom"
                inputStyle={styles.textinput}
                onChangeText={ handleChange("fullName")}
                onBlur={() => handleBlur("fullName")}
                value={values.fullName} 
             
             />
             
              <TextInput
                textAlignVertical="center"
                editable={false}
                style={styles.textinput}
                placeholder="9800000"
              />
               <AppTextInput
                textAlignVertical="center"
                placeholder="Email"
                inputStyle={styles.textinput}
                onChangeText={ handleChange("email")}
                onBlur={() => handleBlur("email")}
                value={values.email} 
             
             />
            
            <AppTextInput
                textAlignVertical="top"
                placeholder="Address"
                inputStyle={styles.textinputAddress}
                onChangeText={handleChange("address")}
                onBlur={() => handleBlur("address")}
                value={values.address}
              />
         
                <AppTextInput
                textAlignVertical="top"
                placeholder="Address"
                inputStyle={styles.textinputAddress}
                onChangeText={handleChange("address")}
                onBlur={() => handleBlur("address")}
               value={values.address}
              />
              <TouchableOpacity style={styles.adressecontainer} onPress={() => {}}>
                <AppText fontSize={20} fontWeight={700} style={styles.submitadresse}>Add address</AppText>
                <Icon name="home" size={20} color="#887700" />
              </TouchableOpacity>
              <View style={{height : "15%"}}>

              </View>
              <AppButton
                onPress={() => handleSubmit()}
                title={"Sauvegarder"}
                color={themeColors.primaryColor}
                textColor={themeColors.TextColor}
                fontSize={20}
                fontWeigth="700"
                style={styles.sauvegardecontainer}
                width="49%"
              />
            </View>
          )}
        </Formik>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
    marginTop : 20,
  },
  formwrapper: {
    height: "85%",
    width: "100%",
  },
  textinput: {
    height: 40,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding : 5
  },
  submitadresse: {
    fontSize : 20,
    fontWeight : '700',
    lineHeight :24,
    fontStyle : "normal",
    textAlign : "center"
  },
  adressecontainer: {
    display : "flex",
    flexDirection : "row",
    height : 40,
    marginTop : 10,
    width : "75%",
    borderStyle : "solid",
    borderWidth : 2,
    borderRadius : 5,
    alignSelf : "center",
    alignItems : "center",
    justifyContent: "space-between",
    padding : 5,
    backgroundColor : themeColors.secondaryColor

  },
  viewform : {
    display : "flex",
    height: "100%", 
  },
  sauvegardecontainer : {
    height : 40,
    width : "75%",
    borderStyle : "solid",
    borderWidth : 2,
    borderRadius : 5,
    padding : 5,
    justifyContent : "center",
    alignSelf : "center",
    alignItems : "center",
    backgroundColor : themeColors.primaryColor
  },
  submitsauvgarde : {
    fontSize : 20,
    fontStyle : "normal",
    lineHeight : 24,
    fontWeight : "700"

  },
  textTitle : {
    width : "70%",
    marginBottom : 20,
    justifyContent : "center",
    alignSelf : "center",
    fontSize : 18,
    fontWeight : "700",
    lineHeight : 18
  },
  textinputAddress : {
    height: 80,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding : 5
  }
});
export default ProfileEditForm;
