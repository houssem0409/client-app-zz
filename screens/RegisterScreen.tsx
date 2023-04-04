import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  Pressable,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import { themeColors } from "../utils/Theme/Colors";
import { infoProfileValidationSchema } from "../utils/Validation";

import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { addInfoProfile, getAddresses } from "../services/User.service";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import ModalNotification from "../components/modals/ModalNotification";
const data = [{ address: "dfgtgtdgtdg", selcted: true }];
interface dataProps {
  phoneNumber: string,
  FullName: string,
  Email: string,
}
function RegisterScreen(): React.ReactElement {
  const navigation: any = React.useContext(NavigationContext);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const doAddProfileInfo = async (data: dataProps) => {
    const token = await getFromSecureStorage("token");

    addInfoProfile(data, token)
      .then((response) => {
        if (!response.success) {
          setShowError(true);
          return;
        }
        if (response.success) {
          setShowSuccess(true);
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  useEffect(() => {}, []);
  return (
    <View style={{ flex: 1 }}>
      <View testID="Register-screen-container-test-id" style={styles.container}>
        <View style={styles.header}>
          <View style={{ height: "100%", width: "50%" }}>
            <Image
              style={styles.Logo}
              source={require("./../assets/PizzaFactoryLogo.png")}
            />
          </View>
          <View
            style={{
              height: "100%",
              width: "50%",
              justifyContent: "center",
            }}
          >
            <Pressable
              style={{
                height: 80,
                width: "30%",
                alignSelf: "flex-end",
                justifyContent: "center",
              }}
              onPress={() => navigation.navigate("DrawerNavigation")}
            >
              <Text style={{ alignSelf: "center" }}>Passer</Text>
            </Pressable>
          </View>
        </View>
        {showSuccess && (
          <ModalNotification
            title="success"
            message="profile est mis à jour avec success"
            setShowSuccess={setShowSuccess}
          />
        )}
        {showError && (
          <ModalNotificationError
            title="error"
            message="oups probleme de mise à jour"
            setShowError={setShowError}
          />
        )}

        <View style={styles.boddy}>
          <View style={styles.formwrapper}>
            <AppText fontSize={18} fontWeight={700} style={styles.textTitle}>
              Complétez votre profile
            </AppText>

            <Formik
              validationSchema={infoProfileValidationSchema}
              validateOnMount
              initialValues={{
                fullName: "",
                email: "",
              }}
              onSubmit={async (values) => {
                console.log(values);

                const phone = await getFromSecureStorage("phoneNumber");
                doAddProfileInfo({
                  phoneNumber: phone,
                  FullName: values.fullName,
                  Email: values.email,
                });
              }}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <KeyboardAwareScrollView
                  contentContainerStyle={{ height: "100%" }}
                >
                  <View style={styles.viewform}>
                    <View style={{ height: "80%", paddingBottom: 10 }}>
                      <ScrollView showsVerticalScrollIndicator={false}>
                        <AppText
                          fontWeight={400}
                          fontSize={14}
                          style={styles.textDsec}
                        >
                          Nom et Prénom
                        </AppText>
                        <AppTextInput
                          testID="input-fullname-test-id"
                          textAlignVertical="center"
                          placeholder="Nom et Prénom"
                          inputStyle={styles.textinput}
                          onChangeText={handleChange("fullName")}
                          onBlur={() => handleBlur("fullName")}
                          value={values.fullName}
                        />
                        {errors.fullName && touched.fullName && (
                          <Text
                            testID="text-error-name-id"
                            style={{
                              fontSize: 10,
                              color: "red",
                              alignSelf: "center",
                              width: "85%",
                            }}
                          >
                            {errors.fullName}
                          </Text>
                        )}
                        <AppText
                          fontWeight={400}
                          fontSize={12}
                          style={styles.textDsec}
                        >
                          Email
                        </AppText>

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
                              width: "85%",
                            }}
                          >
                            {errors.email}
                          </Text>
                        )}
                      </ScrollView>
                    </View>

                    <View
                      style={{
                        height: "20%",
                        width: "100%",
                        marginTop: "10%",
                        justifyContent: "center",
                      }}
                    >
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
    alignSelf: "flex-start",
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
  containerScreen: {
    flex: 1,
    backgroundColor: "#fff",
    height: "95%",
  },

  formwrapper: {
    height: "100%",
    width: "100%",
  },
  textinput: {
    height: WINDOW_HEIGHT * 0.092,
    width: "90%",
    borderStyle: "solid",
    borderRadius: 10,
    borderWidth: 2,
    alignSelf: "center",
    padding: 10,
    borderColor: "#A5A5A5",
  },
  textDsec: {
    height: 35,
    width: "90%",
    alignSelf: "center",
    marginTop: 10,
    padding: 5,
    lineHeight: 24,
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
    height: 480,
  },
  sauvegardecontainer: {
    height: WINDOW_HEIGHT * 0.092,
    width: "90%",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 10,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.primaryRedColor,
    borderColor: themeColors.primaryRedColor,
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
    fontSize: 14,
    paddingLeft: 5,
  },
});

export default RegisterScreen;
