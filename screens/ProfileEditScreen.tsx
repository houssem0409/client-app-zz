import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/AntDesign";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import DefaultPizza from "../components/PizzaCards/DefaultPizza";
import ProfileEditForm from "../components/Profile/ProfileEditForm";
import SizeButtons from "../components/SizeButtons";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { infoProfileValidationSchema } from "../utils/Validation";

export const ProfileEditScreen = () => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={{ flex: 1 }}>
      <View testID="Profile-edit-screen-test-id" style={styles.containerScreen}>
        <Pressable
          testID="Profile-edit-screen-btn-goback-test-id"
          style={{
            height: "12%",
            width: "100%",
            justifyContent: "flex-end",
            marginLeft: 10,
          }}
          onPress={() => navigation.navigate("Profile")}
        >
          <Icon name="left" size={20} color="black" />
        </Pressable>
        <View
          testID="Profile-edit-screen-form-test-id"
          style={styles.container}
        >
          <View style={styles.formwrapper}>
            <AppText fontSize={18} fontWeight={700} style={styles.textTitle}>
              Informations de profile
            </AppText>

            <Formik
              validationSchema={infoProfileValidationSchema}
              validateOnMount
              initialValues={{
                fullName: "",
                email: "",
                phonenumber: "",
                address: "",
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
                <KeyboardAwareScrollView>
                  <View style={styles.viewform}>
                    <View style={{ height: "80%", paddingBottom: 10 }}>
                      <ScrollView showsVerticalScrollIndicator={false}>
                        <AppTextInput
                          testID="input-fullname-test-id"
                          textAlignVertical="center"
                          placeholder="Nom et Prénom"
                          inputStyle={styles.textinput}
                          onChangeText={handleChange("fullName")}
                          onBlur={() => handleBlur("fullName")}
                          value={values.fullName}
                        />
                        {errors.fullName && (
                          <Text
                            testID="text-error-name-id"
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
                          testID="phone-test-id"
                          textAlignVertical="center"
                          onChangeText={handleChange("phonenumber")}
                          inputStyle={styles.textinput}
                          placeholder="9800000"
                          onBlur={() => handleBlur("phonenumber")}
                        />
                        {errors.phonenumber && (
                          <Text
                            testID="text-error-phone-id"
                            style={{
                              fontSize: 10,
                              color: "red",
                              alignSelf: "center",
                              width: "70%",
                            }}
                          >
                            {errors.phonenumber}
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
                        {errors.email && (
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

                        <AppTextInput
                          textAlignVertical="top"
                          placeholder="Address"
                          inputStyle={styles.textinputAddress}
                          onChangeText={handleChange("address")}
                          onBlur={() => handleBlur("address")}
                          value={values.address}
                        />
                        {errors.address && touched.address && (
                          <Text
                            style={{
                              fontSize: 10,
                              color: "red",
                              alignSelf: "center",
                              width: "70%",
                            }}
                          >
                            {errors.address}
                          </Text>
                        )}

                        <TouchableOpacity
                          style={styles.adressecontainer}
                          onPress={() => {}}
                        >
                          <AppText
                            fontSize={20}
                            fontWeight={700}
                            style={styles.submitadresse}
                          >
                            Add address
                          </AppText>
                          <Icon name="home" size={20} color="#887700" />
                        </TouchableOpacity>
                      </ScrollView>
                    </View>

                    <View style={{ height: "20%", width: "100%" }}>
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() => handleSubmit()}
                        title={"Sauvegarder"}
                        color={themeColors.primaryColor}
                        textColor={themeColors.whiteColor}
                        fontSize={20}
                        fontWeigth="700"
                        style={styles.sauvegardecontainer}
                        width="49%"
                      />
                    </View>
                  </View>
                </KeyboardAwareScrollView>
              )}
            </Formik>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  containerScreen: {
    flex: 1,
    backgroundColor: "#fff",
    height: "95%",
  },
  container: {
    height: "100%",
    width: "100%",
    marginTop: 20,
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
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    borderColor : "#A5A5A5"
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
    borderWidth: 2,
    borderRadius: 5,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 5,
    backgroundColor: themeColors.secondaryColor,
  },
  viewform: {
    display: "flex",
    height: 480,
  },
  sauvegardecontainer: {
    height: "50%",
    width: "75%",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 5,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.btnGreen,
    borderColor : themeColors.btnGreen
  },
  submitsauvgarde: {
    fontSize: 20,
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
    lineHeight: 18,
  },
  textinputAddress: {
    height: 80,
    width: "75%",
    borderStyle: "solid",
    borderRadius: 5,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    borderColor : "#A5A5A5",
    
  },
});
