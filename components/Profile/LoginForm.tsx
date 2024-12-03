import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useState } from "react";
import { View, StyleSheet, Image, Pressable, Linking } from "react-native";
import { postPhoneNumber } from "../../services/User.service";
import { themeColors } from "../../utils/Theme/Colors";
import { loginPhoneNumberValidation } from "../../utils/Validation";
import AppButton from "../Buttons/AppButton";
import AppPhoneNumberInput from "../Buttons/AppPhoneNumberInput";
import AppText from "../Buttons/AppText";
import ModalNotificationError from "../modals/ModalNotificationError";
import { useWindowDimensions } from "react-native";

import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

import AnimatedLottieView from "lottie-react-native";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import envconf from "../../envConf";

interface props {
  setShowLoading: (args: boolean) => void;
  showLoading: boolean;
  notificationPermission?: any;
  setModalPermission: any;
}

const LoginForm = ({
  setShowLoading,
  showLoading,
  notificationPermission,
  setModalPermission,
}: props) => {
  const [showError, setShowError] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);
  const { height } = useWindowDimensions();
  const [errorMessage, setErrorMessage] = useState("");
  const { setNetworkError } = React.useContext(AppContext) as AppContextType;
  const [countryCode, setCountryCode] = useState<any>("216"); // Default is "TN" (Tunisia)
  const [countryShortName, setCountryShortName] = useState<any>("TN"); // Default is "TN" (Tunisia)

  const loginAction = async (values: any) => {
    setShowLoading(true);

    if (values?.phoneNumber == "17817545") {
      setShowLoading(false);
      navigation.navigate("VerficationCode", {
        phoneNumber: values?.phoneNumber,
        countryCode: `+216`,
      });
      return;
    }

    if (envconf?.ENV_MODE == "DEV") {
      setShowLoading(false);
      navigation.navigate("VerficationCode", {
        phoneNumber: values.phoneNumber,
        countryCode: `+${countryCode}`,
      });
      return;
    }
    postPhoneNumber({
      phoneNumber: parseInt(values.phoneNumber),
      countryCode: `+${countryCode}`,
    })
      .then((response) => {
        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setShowLoading(false);
          navigation.navigate("VerficationCode", {
            phoneNumber: values.phoneNumber,
            countryCode: countryCode,
          });
        } else {
          setShowLoading(false);

          setShowError(true);
          setErrorMessage(response?.message);
        }
      })
      .catch((error) => {
        setShowError(true);
        console.log("error", error);
      })
      .finally(() => {
        setShowLoading(false);
      });
  };

  const handlePress = () => {
    const url = "https://pizzaie.com/privacy-policy";
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL: ", err)
    );
  };

  return (
    <View>
      <View style={{ height: "100%" }}>
        <View style={styles.header}>
          <View style={styles.ViewLogo}>
            <Image
              style={styles.Logo}
              source={require("./../../assets/LogoPizzaie.png")}
            />
          </View>
        </View>
        <Formik
          validationSchema={loginPhoneNumberValidation(countryShortName)}
          validateOnMount
          initialValues={{
            phoneNumber: "",
          }}
          onSubmit={async (values) => {
            loginAction(values);
          }}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
            <>
              {showError ? (
                <ModalNotificationError
                  message={errorMessage}
                  title="error"
                  setShowError={setShowError}
                />
              ) : null}
              <View style={styles.content}>
                <View style={{ alignSelf: "center", marginBottom: 10 }}>
                  <AppText fontSize={18} fontWeight={600} color="#ffffff">
                    Entrez votre numéro de téléphone
                  </AppText>
                </View>

                <AppPhoneNumberInput
                  onSubmitEditing={handleSubmit}
                  returnKeyType="go"
                  style={[styles.textinput]}
                  defaultValue={values?.phoneNumber}
                  placeholder="Téléphone"
                  value={values?.phoneNumber}
                  onChangeText={(value: string) => {
                    handleChange("phoneNumber")(value);
                  }}
                  countryCode={countryCode}
                  setCountryCode={setCountryCode}
                  countryShortName={countryShortName}
                  setCountryShortName={setCountryShortName}
                />
                {errors.phoneNumber && touched.phoneNumber && (
                  <AppText
                    testID="text-error-name-id"
                    style={{
                      color: "red",
                      alignSelf: "center",
                      width: "85%",
                      marginTop: 5,
                    }}
                    fontSize={12}
                    color="red"
                    fontWeight={400}
                  >
                    {errors?.phoneNumber}
                  </AppText>
                )}
              </View>
              <View style={styles.footer}>
                <Pressable
                  style={{ alignSelf: "center", marginBottom: 25 }}
                  // onPress={() => {
                  //   navigation.navigate("DrawerNavigation", {
                  //     screen: "Home",
                  //   });
                  // }}
                >
                  {/* <AppText fontSize={16} fontWeigth={600} color="#ffffff">
                    Découvrir en invité
                  </AppText> */}
                </Pressable>
                <View>
                  {showLoading ? (
                    <View
                      style={{
                        justifyContent: "center",
                        alignSelf: "center",
                        alignContent: "center",
                        alignItems: "center",
                        width: "50%",
                        height: "50%",
                      }}
                    >
                      <AnimatedLottieView
                        source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                        autoPlay
                        loop
                        style={{height : "40%" , width : "40%"}}
                      />
                    </View>
                  ) : (
                    <AppButton
                      onPress={() => handleSubmit()}
                      title={"Suivant"}
                      color={themeColors.primaryRedColor}
                      textColor={themeColors.whiteColor}
                      fontSize={18}
                      fontWeigth={600}
                      style={styles.button}
                      width="49%"
                    />
                  )}
                  <View
                    testID="terms-policy-test-id"
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      height: (height * 5) / 100,
                    }}
                  >
                    <Pressable
                      style={styles.policy}
                      onPress={() => handlePress()}
                    >
                      <AppText
                        fontWeight={400}
                        color="#ffffff"
                        fontSize={12}
                        style={{ textAlign: "center" }}
                      >
                        En vous connectant vous accepter nos{" "}
                      </AppText>
                      <AppText
                        fontSize={12}
                        color="#ffffff"
                        fontWeight={600}
                        style={{ textAlign: "center" }}
                      >
                        conditions
                      </AppText>
                      <AppText
                        fontWeight={400}
                        color="#ffffff"
                        fontSize={12}
                        style={{ textAlign: "center" }}
                      >
                        ,
                      </AppText>
                      <AppText fontSize={12} fontWeight={600} color="#ffffff">
                        Politique de confidentialité
                      </AppText>

                      <AppText fontWeight={400} color="#ffffff" fontSize={12}>
                        , et{" "}
                      </AppText>
                      <AppText fontWeight={600} color="#ffffff" fontSize={12}>
                        utilisation de cookies
                      </AppText>
                    </Pressable>
                  </View>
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
    height: "15%",
    justifyContent: "center",
  },
  footer: {
    width: "100%",
    height: "50%",
    justifyContent: "flex-end",
  },
  text: {
    fontSize: 16,
    alignSelf: "flex-end",
    color: "#A1A1A1",
    lineHeight: 24,
  },
  textinput: {
    borderStyle: "solid",
    borderColor: "#F5F5F5",
    backgroundColor: "#FDFDFD",
    borderRadius: 9,
    borderWidth: 1,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    textAlign: "center",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 100,
    width: 100,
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
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 9,
    color: "black",
    alignItems: "center",
  },
  policy: {
    display: "flex",
    alignSelf: "center",
    justifyContent: "center",
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 15,
  },
  ViewLogo: {
    justifyContent: "center",
    alignSelf: "center",
    padding: 22,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
export default LoginForm;
