import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Modal,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Spinner from "react-native-loading-spinner-overlay/lib";
import { postPhoneNumber } from "../../services/User.service";
import saveToSecureStorage from "../../utils/secure-storage/saveToSecureStorage";
import { themeColors } from "../../utils/Theme/Colors";
import { loginPhoneNumberValidation } from "../../utils/Validation";
import AppButton from "../Buttons/AppButton";
import AppPhoneNumberInput from "../Buttons/AppPhoneNumberInput";
import AppText from "../Buttons/AppText";
import AppTextInput from "../Buttons/AppTextInput";
import ModalNotification from "../modals/ModalNotification";

const LoginForm = ({ setShowLoading, showLoading }: any) => {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);

  const startLoading = () => {
    setShowLoading(true);
    setTimeout(() => {
      setShowLoading(false);
    }, 3000);
  };

  const successMessage = (phonenumber: string) => {
    return (
      <View
        style={{
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          phone number +216
          <Text style={{ color: themeColors.validPayement }}>
            {phonenumber}
          </Text>
          Registered succesfuly
        </AppText>
      </View>
    );
  };
  const errorMessage = (phonenumber: string) => {
    return (
      <View
        style={{
          height: "5%",
          width: "90%",
          backgroundColor: themeColors.secondaryColor,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
          alignSelf: "center",
        }}
      >
        <AppText fontSize={12} fontWeight={700}>
          phone number +216
          <Text style={{ color: themeColors.cancelOrder }}>{phonenumber}</Text>
          unable to be registered
        </AppText>
      </View>
    );
  };

  // useEffect(() => {
  //   setShowError(false);
  //   setShowSuccess(false);
  //   if (showSuccess) {
  //     navigation.navigate("VerficationCode", {});
  //   }
  //   return () => {
  //     setShowError(false);
  //     setShowSuccess(false);
  //   };
  // }, [showSuccess]);
  return (
    <View>
      <View style={{ height: 700 }}>
        <Spinner
          //visibility of Overlay Loading Spinner
          visible={showLoading}
          //Text with the Spinner
          textContent={"Loading..."}
          //Text style of the Spinner Text
          textStyle={styles.spinnerTextStyle}
        />
        <View style={styles.header}>
          <View style={styles.ViewLogo}>
            <Image
              style={styles.Logo}
              source={require("./../../assets/PizzaFactoryLogo.png")}
            />
          </View>
        </View>
        <Formik
          validationSchema={loginPhoneNumberValidation}
          validateOnMount
          initialValues={{
            phoneNumber: "",
          }}
          onSubmit={(values) => {
            console.log(values);
            startLoading();
            postPhoneNumber({ phoneNumber: parseInt(values.phoneNumber) })
              .then((response) => {
                if (response.success) {
                  setShowSuccess(true);
                  navigation.navigate("VerficationCode", {
                    phoneNumber: values.phoneNumber,
                  });
                } else {
                  setShowError(true);
                  console.log(response);
                }
              })
              .catch((error) => {
                setShowError(true);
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
            <>
              {!showError && !showSuccess ? (
                <View style={{ height: "5%" }}></View>
              ) : null}
              {showSuccess ? successMessage(values.phoneNumber) : null}
              {showError ? errorMessage(values.phoneNumber) : null}
              <View style={styles.content}>
                <AppPhoneNumberInput
                  onSubmitEditing={handleSubmit}
                  returnKeyType="go"
                  style={[styles.textinput]}
                  defaultValue={values?.phoneNumber}
                  placeholder="PhoneNumber"
                  value={values?.phoneNumber}
                  onChangeText={(value: string) => {
                    handleChange("phoneNumber")(value);
                  }}
                />
                {errors.phoneNumber && touched && (
                  <Text
                    style={{
                      fontSize: 10,
                      color: "red",
                      alignSelf: "center",
                      width: "70%",
                    }}
                  >
                    {errors.phoneNumber}
                  </Text>
                )}
              </View>
              <View style={styles.footer}>
                <View style={{ alignSelf: "center" }}>
                  <AppText
                    fontSize={16}
                    fontWeigth={700}
                    color={themeColors.DiscoverTextColor}
                    onPress={() => navigation.navigate("DrawerNavigation")}
                  >
                    Discover as guest
                  </AppText>
                </View>
                <View style={styles.btnStart}>
                  <AppButton
                    onPress={() => handleSubmit()}
                    title={"Start"}
                    color={themeColors.primaryRedColor}
                    textColor={themeColors.whiteColor}
                    fontSize={20}
                    fontWeigth={700}
                    style={styles.button}
                    width="49%"
                  />
                </View>
              </View>
            </>
          )}
        </Formik>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    backgroundColor: "white",
  },
  header: {
    width: "100%",
    height: "30%",
    justifyContent: "flex-end",
  },
  content: {
    width: "100%",
    height: "25%",
    justifyContent: "center",
  },
  footer: {
    width: "100%",
    height: "33%",
    justifyContent: "space-evenly",
  },
  btnStart: {},
  text: {
    fontSize: 16,
    fontFamily: "serif",
    alignSelf: "flex-end",
    color: "#A1A1A1",
    lineHeight: 24,
  },
  textinput: {
    borderStyle: "solid",
    borderColor: "#A3A3A3",
    backgroundColor: "#FDFDFD",
    borderRadius: 5,
    borderWidth: 1,
    height: 60,
    width: "70%",
    alignSelf: "center",
    padding: 5,
    textAlign: "center",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 180,
    width: 180,
    resizeMode: "contain",
  },
  textButton: {
    color: "black",
    alignSelf: "center",
    fontSize: 20,
    fontWeight: "700",
  },
  button: {
    justifyContent: "center",
    backgroundColor: themeColors.primaryRedColor,
    height: 40,
    width: "70%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 5,
    color: "black",
    alignItems: "center",
  },
  policy: {
    height: 50,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 12,
  },
  ViewLogo: {
    justifyContent: "flex-end",
    alignSelf: "center",
    height: 180,
    width: 180,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
export default LoginForm;
