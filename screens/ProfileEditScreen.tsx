import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Text,
  Modal,
  KeyboardAvoidingView,
  Keyboard,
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
import AnimatedLottieView from "lottie-react-native";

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
  const inputRef = useRef(null);

  const isFocused = useIsFocused();
  const {
    sellingType,
    networkError,
    setNetworkError,
    setScreenRedirection,
    screenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const doAddProfileInfo = async (data: any) => {
    const token = await getFromSecureStorage("token");
    setLoading(true);

    addInfoProfile(data, token)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("ProfileEdit");
          setLoading(false)
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setLoading(false);
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response.success) {
          setLoading(false);
          setShowSuccess(true);
          setSuccessMessage(response?.message);
        }
      })
      .catch((error) => {
        setLoading(false)
        console.log(error);
      })
      .finally(() => {
        setLoading(false)
        navigation.goBack();
      });
  };

  useEffect(() => {
    setInitialValues({
      fullName: route?.params?.FullName,
      email: route?.params?.Email,
    });
    inputRef.current.focus();
    // Keyboard.addListener()
  }, [route.params, isFocused, setInitialValues]);

  return (
    <View style={{ flex: 1 }}>
      <View testID="Profile-edit-screen-test-id" style={styles.containerScreen}>
        {/* <Spinner
          visible={loading}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        /> */}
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
          <KeyboardAvoidingView
            behavior="padding"
            testID="loginContainer-test-id"
          >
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
                    contentContainerStyle={{
                      height: "100%",
                    }}
                  >
                    <View style={styles.viewform}>
                      <View style={{ height: "90%" }}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                          <View
                            style={{
                              width: "90%",
                              alignSelf: "center",
                              marginBottom: 10,
                            }}
                          >
                            <AppText
                              fontSize={16}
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
                                  inRef={inputRef}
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
                                <Icon name="close" size={18} color="#000" />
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
                              fontSize={16}
                              fontWeight={400}
                              style={styles.label}
                            >
                              E-mail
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
                                <Icon name="close" size={18} color="#000" />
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
                          <View
                            style={{
                              width: "90%",
                              alignSelf: "center",
                              marginTop: 15,
                            }}
                          >
                            <AppText
                              fontSize={16}
                              fontWeight={400}
                              style={styles.label}
                            >
                              Téléphone
                            </AppText>

                            <AppText
                              fontSize={14}
                              fontWeight={400}
                              color="#000"
                              style={{
                                marginTop: 15,
                                marginLeft: 10,
                                lineHeight: 24,
                              }}
                            >
                              +216 {route.params.phoneNumber.substring(0, 2)}{" "}
                              {route.params.phoneNumber.substring(2, 5)}{" "}
                              {route.params.phoneNumber.substring(5, 8)}
                            </AppText>
                          </View>
                        </ScrollView>
                      </View>

                      {loading ? (
                        <AnimatedLottieView
                          source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                          autoPlay
                          loop
                          style={{
                            alignSelf: "center",
                            width: "50%",
                            height: "50%",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        />
                      ) : (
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
                      )}
                      <AppButton
                        testID="submit-button-test-id"
                        onPress={() => navigation.goBack()}
                        title={"Annuler"}
                        color={themeColors.primaryColor}
                        textColor="#FF8686"
                        fontSize={14}
                        fontWeigth="500"
                        style={styles.cancelcontainer}
                        width="49%"
                      />
                    </View>
                  </KeyboardAwareScrollView>
                )}
              </Formik>
            </View>
          </KeyboardAvoidingView>
        </View>
      </View>
      {/* <View testID="Pizza-order-screen-modal-switch-test-id">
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
      </View> */}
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
    height: WINDOW_HEIGHT * 0.075,
    width: "100%",
    alignSelf: "center",
    padding: 10,
    fontSize: 14,
    color: "#000000",
  },
  submitadresse: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
    fontStyle: "normal",
    textAlign: "center",
  },

  viewform: {
    display: "flex",
    height: "60%",
  },
  sauvegardecontainer: {
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 10,
    padding: 5,
    marginVertical: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.btnGreen,
    borderColor: themeColors.btnGreen,
  },
  cancelcontainer: {
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    borderStyle: "solid",
    borderRadius: 10,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.whiteColor,
  },

  label: {
    lineHeight: 24,
    color: "#000",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
