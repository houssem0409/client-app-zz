import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, TouchableOpacity, TextInput } from "react-native";
import { Formik } from "formik";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppTextInput from "../Buttons/AppTextInput";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { loginValidationSchema } from "../../utils/Validation";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { ScrollView } from "react-native-gesture-handler";

const ProfileForm = () => {
  const navigation: any = React.useContext(NavigationContext);
   const [phone , setPhone] = useState("")
  const getPhoneNumber = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token")
    console.log("token" , token)
    console.log("datafffffff",data)
    if (data) {
      if( (typeof parseInt(data)) == "number")
      setPhone(data)
    }else{
      setPhone("")
    }
  };
  useEffect(() => {
      getPhoneNumber()
  }, [])
   
  return (
    <View style={styles.container}>

      <View style={styles.formwrapper}>
        <AppText fontSize={18} fontWeight={700} style={styles.textTitle}>
          Votre profile
        </AppText>

        <Formik
          validationSchema={loginValidationSchema}
          initialValues={{
            fullName: "",
            email: "",
            phonenumber: 0,
          }}
          onSubmit={(values) => console.log(values)}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <View style={styles.viewform}>
              <AppTextInput
                testID="Profile-form-input-fullname-test-id"
                textAlignVertical="center"
                placeholder="Nom et Prénom"
                inputStyle={styles.textinput}
                onChangeText={handleChange("fullName")}
                onBlur={() => handleBlur("fullName")}
                value={values.fullName}
              />
              {errors.fullName && (
                <Text
                  testID="profile-form-text-error-name-id"
                  style={{
                    fontSize: 10,
                    color: "red",
                    alignSelf: "center",
                    width: "70%",
                  }}
                >
                  {errors.fullName}
                </Text>
              )}

              <AppTextInput
                testID="email-test-id"
                textAlignVertical="center"
                placeholder="Email"
                inputStyle={styles.textinput}
                onChangeText={handleChange("email")}
                onBlur={() => handleBlur("email")}
                value={values.email}
              />
              {errors.email && touched.email && (
                <Text
                  testID="text-error-email-id"
                  style={{
                    fontSize: 10,
                    color: "red",
                    alignSelf: "center",
                    width: "70%",
                  }}
                >
                  {errors.email}
                </Text>
              )}
              <TextInput
                 editable={false}
                testID="phone-test-id"
                textAlignVertical="center"
                placeholder="9800000"
                style={styles.textinput}
                value={phone}
              />
             

              <TouchableOpacity
                style={styles.adressecontainer}
                onPress={() => navigation.navigate("DrawerNavigation")}
              >
                <AppText
                  fontSize={20}
                  fontWeight={700}
                  style={styles.submitadresse}
                >
                  Votre addresse
                </AppText>
                <Icon name="home" size={20} color="#887700" />
              </TouchableOpacity>
              <View style={{ height: "40%" }}></View>
              <AppButton
                testID="Profile-form-submit-button-test-id"
                onPress={() => handleSubmit()}
                title={"Sauvegarder"}
                color={themeColors.primaryRedColor}
                textColor={themeColors.whiteColor}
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
  },
  formwrapper: {
    height: "100%",
    width: "100%",
  },
  textinput: {
    height: 40,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 1,
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    borderColor : themeColors.grayBorderInput
  },
  submitadresse: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
    fontStyle: "normal",
    textAlign: "center",
  },
  adressecontainer: {
    display: "flex",
    flexDirection: "row",
    height: 40,
    marginTop: 10,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 5,
    backgroundColor: themeColors.secondaryColor,
  },
  viewform: {
    display: "flex",
    height: "100%",
  },
  sauvegardecontainer: {
    height: 40,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.primaryRedColor,
  },
  submitsauvgarde: {
    fontStyle: "normal",
    lineHeight: 24,
    fontWeight: "700",
  },
  textTitle: {
    width: "70%",
    marginBottom: 20,
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 18,
  },
});
export default ProfileForm;
