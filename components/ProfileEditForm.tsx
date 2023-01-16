import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import {
  Formik,
  FormikHelpers,
  FormikProps,
  Form,
  Field,
  FieldProps,
} from "formik";
import Icon from 'react-native-vector-icons/AntDesign';
import { themeColors } from "../utils/Theme/Colors";


const ProfileEditForm = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <View style={styles.formwrapper}>
        <Text style={styles.textTitle}>Informations de profile</Text>
        <Formik
          initialValues={{
            fullName: "",
            email: "",
          }}
          onSubmit={(values) => console.log(values)}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View style={styles.viewform}>
              <TextInput
              placeholder="Nom et Prénom"
                style={styles.textinput}
                onChangeText={handleChange("fullName")}
                onBlur={handleBlur("fullName")}
                value={values.fullName}
              />
              <TextInput
                editable={false}
                style={styles.textinput}
                placeholder="9800000"
              />
              <TextInput
              placeholder="Email"
                style={styles.textinput}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
                <TextInput
                placeholder="Address"
                style={styles.textinputAddress}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
              />
                <TextInput
                placeholder="Address"
                style={styles.textinputAddress}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
              />
              <TouchableOpacity style={styles.adressecontainer} onPress={() => navigation.navigate("Profile")}>
                <Text style={styles.submitadresse}>Add address</Text>
                <Icon name="home" size={20} color="#887700" />
              </TouchableOpacity>
              <View style={{height : "15%"}}>

              </View>
               <TouchableOpacity style={styles.sauvegardecontainer}>
                <Text style={styles.submitsauvgarde}>Save</Text>
              </TouchableOpacity>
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
    marginTop : 10,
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
