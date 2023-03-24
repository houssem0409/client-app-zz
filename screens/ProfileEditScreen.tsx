import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, ScrollView, Text } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/AntDesign";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import ModalNotification from "../components/modals/ModalNotification";

import { addInfoProfile, getAddresses } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { infoProfileValidationSchema } from "../utils/Validation";

export const ProfileEditScreen = ({ route }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const [listAddresses, setListAddresses] = useState([]);
  const [phone, setPhone] = useState("");
  const [modalHiden, setModalHiden] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showDeleteError, setShowDeleteError] = useState(false);
  const { profileInfo } = route.params;
  const getPhoneNumber = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    if (data) {
      if (typeof parseInt(data) == "number") setPhone(data);
    } else {
      setPhone("");
    }
  };

  const getListAddress = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getAddresses(data, token)
      .then((response) => {
        if (response.success) {
          setListAddresses(response.content.addresses);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const successMessage = (message: any) => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop: "22%",
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          {message}
        </AppText>
      </View>
    );
  };
  const errorMessage = () => {
    return (
      <View
        style={{
          position: "absolute",
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
          marginTop: 10,
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          unable to add address
        </AppText>
      </View>
    );
  };
  const doAddProfileInfo = async (data: any) => {
    const token = await getFromSecureStorage("token");

    addInfoProfile(data, token)
      .then((response) => {
        if (response.success) {
          setShowSuccess(true);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getPhoneNumber();
    getListAddress();

    if (showSuccess) {
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }
  }, [setListAddresses]);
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
          <View
            style={{
              position: "absolute",
              top: 10,
              height: "10%",
              width: "100%",
            }}
          >
            {showSuccess && (
              <View
                style={{
                  position: "absolute",
                  height: 90,
                  width: "100%",
                  bottom: 180,
                }}
              >
                <ModalNotification
                  title="profile updated successfuly !"
                  setShowSuccess={setShowSuccess}
                />
              </View>
            )}
          </View>
          <View style={styles.formwrapper}>
            <AppText fontSize={18} fontWeight={700} style={styles.textTitle}>
              Informations de profile
            </AppText>

            <Formik
              validationSchema={infoProfileValidationSchema}
              validateOnMount
              initialValues={{
                fullName: route.params.FullName ? route.params.FullName : "",
                email: route.params.Email ? route.params.Email : "",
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
              }: any) => (
                <KeyboardAwareScrollView
                  contentContainerStyle={{ height: "100%" }}
                >
                  <View style={styles.viewform}>
                    <View style={{ height: "90%", paddingBottom: 10 }}>
                      <ScrollView showsVerticalScrollIndicator={false}>
                        <View
                          style={{
                            width: "90%",
                            alignSelf: "center",
                            marginBottom: 10,
                          }}
                        >
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={styles.label}
                          >
                            username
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
                              {errors?.fullName}
                            </Text>
                          )}
                        </View>
                        <View style={{ width: "90%", alignSelf: "center" }}>
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={styles.label}
                          >
                            Téléphone
                          </AppText>
                          <AppText style={{ height: 40 }}>
                            +216 {route.params.phoneNumber}
                          </AppText>
                        </View>
                        <View style={{ width: "90%", alignSelf: "center" }}>
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={styles.label}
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
                                width: "70%",
                              }}
                            >
                              {errors.email}
                            </Text>
                          )}
                        </View>
                      </ScrollView>
                    </View>

                    <View
                      style={{ height: "20%", width: "100%", marginTop: "10%" }}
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
    height: WINDOW_HEIGHT * 0.08,
    width: "100%",
    borderStyle: "solid",
    borderRadius: 10,
    borderWidth: 2,
    alignSelf: "center",
    marginTop: 10,
    padding: 10,
    borderColor: "#A5A5A5",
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
    height: WINDOW_HEIGHT * 0.08,
    width: "90%",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 10,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.btnGreen,
    borderColor: themeColors.btnGreen,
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
    borderColor: "#A5A5A5",
  },
  label: {
    lineHeight: 24,
  },
});
