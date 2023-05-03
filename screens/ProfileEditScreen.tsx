import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Text,
  Modal,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Spinner from "react-native-loading-spinner-overlay/lib";
import Icon from "react-native-vector-icons/AntDesign";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import AppTextInput from "../components/Buttons/AppTextInput";
import ModalNotification from "../components/modals/ModalNotification";
import ModalNotificationError from "../components/modals/ModalNotificationError";

import { addInfoProfile, getAddresses } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { themeColors } from "../utils/Theme/Colors";
import { infoProfileValidationSchema } from "../utils/Validation";
import IconBack from "react-native-vector-icons/Entypo";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

interface routeProp {
  route: {
    key: string;
    name: string;
    params: {
      Email: string;
      FullName: string;
      Status: string;
      adresses: [[Object], [Object], [Object], [Object]];
      id: string;
      phoneNumber: string;
      token: string;
    };
    path: undefined;
  };
}

export const ProfileEditScreen = ({ route }: routeProp): React.ReactElement => {
  const navigation: any = React.useContext(NavigationContext);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const [initialeValues, setInitialValues] = useState({
    fullName: route.params.FullName,
    email: route.params.Email,
  });
  const isFocused = useIsFocused();
  const { sellingType, networkError, setNetworkError } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const doAddProfileInfo = async (data: any) => {
    const token = await getFromSecureStorage("token");
    setLoading(true);

    addInfoProfile(data, token)
      .then((response) => {
        if (!response.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setShowSuccess(true);
          setSuccessMessage(response?.message);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        navigation.goBack();
      });
  };

  useEffect(() => {
    setInitialValues({
      fullName: route?.params?.FullName,
      email: route?.params?.Email,
    });
  }, [route.params, isFocused, setInitialValues]);

  return (
    <View style={{ flex: 1 }}>
      <View testID="Profile-edit-screen-test-id" style={styles.containerScreen}>
        <Spinner
          visible={loading}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        />
        <View
          style={{
            width: "100%",
            height: 80,
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            paddingHorizontal: 5,
            borderBottomColor: "#F3F3F3",
            borderBottomWidth: 0.2,
          }}
        >
          <Pressable
            testID="Profile-screen-btn-goBack-test-id"
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 0.5,
            }}
            onPress={() => navigation.goBack()}
          >
            <IconBack name="chevron-left" size={24} />
          </Pressable>
          <View
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 2,
            }}
          >
            <AppText
              fontSize={18}
              style={{ lineHeight: 27, textAlign: "center" }}
            >
              Modifier le profile
            </AppText>
          </View>
          <Pressable
            style={{
              height: 60,
              width: "100%",
              justifyContent: "flex-end",
              flex: 0.5,
            }}
          ></Pressable>
        </View>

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
                  title="success"
                  message={successMessage}
                  setShowSuccess={setShowSuccess}
                />
              </View>
            )}
            {showError && (
              <View
                style={{
                  position: "absolute",
                  height: 90,
                  width: "100%",
                  bottom: 180,
                }}
              >
                <ModalNotificationError
                  title="error"
                  message={errorMessage}
                  setShowError={setShowError}
                />
              </View>
            )}
          </View>
          <View style={styles.formwrapper}>
            <Formik
              validationSchema={infoProfileValidationSchema}
              validateOnMount
              initialValues={initialeValues}
              onSubmit={async (values) => {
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
                    <View style={{ height: "50%", paddingBottom: 10 }}>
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
                            Nom et Prénom
                          </AppText>
                          <View
                            style={{
                              flexDirection: "row",
                              marginTop: 10,
                              height: WINDOW_HEIGHT * 0.08,
                              width: "100%",
                              justifyContent: "space-between",
                              borderStyle: "solid",
                              alignItems: "center",
                              borderRadius: 10,
                              borderWidth: 1,
                              alignSelf: "center",
                              borderColor: "#F5F5F5",
                              backgroundColor: "#FDFDFD",
                              flexWrap: "wrap",
                            }}
                          >
                            <View
                              style={{
                                height: WINDOW_HEIGHT * 0.08,
                                width: "90%",
                                alignSelf: "center",
                              }}
                            >
                              <AppTextInput
                                testID="input-fullname-test-id"
                                textAlignVertical="center"
                                placeholder="Nom et Prénom"
                                inputStyle={styles.textinput}
                                onChangeText={handleChange("fullName")}
                                onBlur={() => handleBlur("fullName")}
                                value={values.fullName}
                              />
                            </View>
                            <Pressable
                              style={{ width: "10%" }}
                              onPress={() => handleChange("fullName")("")}
                            >
                              <Icon name="close" size={18} />
                            </Pressable>
                          </View>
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
                            Email
                          </AppText>
                          <View
                            style={{
                              flexDirection: "row",
                              marginTop: 10,
                              height: WINDOW_HEIGHT * 0.08,
                              width: "100%",
                              justifyContent: "space-between",
                              borderStyle: "solid",
                              alignItems: "center",
                              borderRadius: 10,
                              borderWidth: 1,
                              alignSelf: "center",
                              borderColor: "#F5F5F5",
                              backgroundColor: "#FDFDFD",
                              flexWrap: "wrap",
                            }}
                          >
                            <View
                              style={{
                                height: WINDOW_HEIGHT * 0.08,
                                width: "90%",
                                alignSelf: "center",
                              }}
                            >
                              <AppTextInput
                                testID="email-test-id"
                                textAlignVertical="center"
                                placeholder="Email"
                                inputStyle={styles.textinput}
                                onChangeText={handleChange("email")}
                                onBlur={() => handleBlur("email")}
                                value={values.email}
                              />
                            </View>
                            <Pressable
                              style={{ width: "10%" }}
                              onPress={() => handleChange("email")("")}
                            >
                              <Icon name="close" size={18} />
                            </Pressable>
                          </View>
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
                              {errors?.email}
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
                      </ScrollView>
                    </View>

                    <View
                      style={{
                        height: "20%",
                        width: "100%",
                        justifyContent: "space-evenly",
                        flexDirection: "row",
                        alignSelf: "center",
                      }}
                    >
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() => navigation.goBack()}
                        title={"Annuler"}
                        color={themeColors.primaryColor}
                        textColor={themeColors.TextColor}
                        fontSize={16}
                        fontWeigth="700"
                        style={styles.cancelcontainer}
                        width="49%"
                      />
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() => handleSubmit()}
                        title={"Sauvegarder"}
                        color={themeColors.primaryColor}
                        textColor={themeColors.whiteColor}
                        fontSize={16}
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
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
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
    alignSelf: "center",
    padding: 10,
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
    height: WINDOW_HEIGHT * 0.08,
    width: "42.5%",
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
  cancelcontainer: {
    height: WINDOW_HEIGHT * 0.08,
    width: "42.5%",
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 10,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.whiteColor,
    borderColor: themeColors.cancelOrder,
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
  spinnerTextStyle: {
    color: "#FFF",
  },
});
