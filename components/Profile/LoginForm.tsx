import { NavigationContext } from "@react-navigation/native";
import { Formik } from "formik";
import React, { useState } from "react";
import { Text, View, StyleSheet, Image, Pressable } from "react-native";
import Spinner from "react-native-loading-spinner-overlay/lib";
import { postPhoneNumber } from "../../services/User.service";
import { onSocketConnect } from "../../utils/socket/socketEvents";
import { themeColors } from "../../utils/Theme/Colors";
import { loginPhoneNumberValidation } from "../../utils/Validation";
import AppButton from "../Buttons/AppButton";
import AppPhoneNumberInput from "../Buttons/AppPhoneNumberInput";
import AppText from "../Buttons/AppText";
import ModalNotification from "../modals/ModalNotification";
import ModalNotificationError from "../modals/ModalNotificationError";
import { useWindowDimensions } from "react-native";
import {
  ENV_MODE,
  PHONE_NUMBER,
  PRIVATE_KEY,
  PUBLIC_KEY,
  TOKEN,
  PRIVATE,
  REACT_NATIVE_API,
} from "@env";
import saveToSecureStorage from "../../utils/secure-storage/saveToSecureStorage";
import { SecureStorageVariablesEnum } from "../../utils/secure-storage/secureStorageVariables";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { useStore } from "react-redux";

import { Store } from "redux";
import { log } from "react-native-reanimated";
import AnimatedLottieView from "lottie-react-native";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
interface props {
  setShowLoading: (args: boolean) => void;
  showLoading: boolean;
}

const LoginForm = ({ setShowLoading, showLoading }: props) => {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const navigation: any = React.useContext(NavigationContext);
  const { height, width } = useWindowDimensions();
  const [errorMessage, setErrorMessage] = useState("");
  const store = useStore() as Store;
  const { sellingType, networkError, setNetworkError , screenRedirection , setScreenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
   
   console.log("ENV_MODE ffff",ENV_MODE);
   
  return (
    <View>
      <View style={{ height: "100%" }}>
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
          onSubmit={async (values) => {
            setShowLoading(true);
            if (ENV_MODE == "DEV") {
              await saveToSecureStorage(
                SecureStorageVariablesEnum.PHONE_NUMBER,
                PHONE_NUMBER
              );
              await saveToSecureStorage(
                SecureStorageVariablesEnum.PUBLIC_KEY,
                PUBLIC_KEY
              );
              await saveToSecureStorage(
                SecureStorageVariablesEnum.PRIVATE_KEY,
                PRIVATE
              );
              await saveToSecureStorage(
                SecureStorageVariablesEnum.TOKEN,
                TOKEN
              );
              await saveToSecureStorage("accountStatus", "Valid");
              setShowSuccess(true);
              setShowLoading(false);
              try {
                store.dispatch({
                  type: "accountStatusSlice/setStatus",
                  payload: { status: "Valid" },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              try {
                store.dispatch({
                  type: "accountStatusSlice/setStatus",
                  payload: { status: "Valid" },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              navigation.navigate("Autorisation");
              return;
            }
            postPhoneNumber({ phoneNumber: parseInt(values.phoneNumber) })
              .then((response) => {
                if(response.status == 500){
                  setNetworkError(true)
                  return
                }
                if (response.success) {
                  setShowLoading(false);
                  // setShowSuccess(true);
                  navigation.navigate("VerficationCode", {
                    phoneNumber: values.phoneNumber,
                  });
                } else {
                  setShowLoading(false);

                  setShowError(true);
                  setErrorMessage(response?.message);
                }
              })
              .catch((error) => {
                setShowError(true);
              })
              .finally(() => {
                setShowLoading(false);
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
              {showError ? (
                <ModalNotificationError
                  message={errorMessage}
                  title="error"
                  setShowError={setShowError}
                />
              ) : null}
              <View style={styles.content}>
                <View style={{ alignSelf: "center", marginBottom: 20 }}>
                  <AppText fontSize={18} fontWeight={600}>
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
                  style={{ alignSelf: "center" }}
                  onPress={() => {
                    console.log("pressed");
                    navigation.navigate("DrawerNavigation");
                  }}
                >
                  <AppText
                    fontSize={16}
                    fontWeigth={600}
                    color={themeColors.DiscoverTextColor}
                  >
                    Découvrir en invité
                  </AppText>
                </Pressable>
                <View>
                  {showLoading ? (
                    <AnimatedLottieView
                      source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                      autoPlay
                      loop
                      style={{
                        alignSelf: "center",
                        width: "100%",
                        height: "60%",
                        justifyContent: "center",
                      }}
                    />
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
                    <View style={styles.policy}>
                      <AppText
                        fontWeight={400}
                        color="#100D10"
                        fontSize={12}
                        style={{ textAlign: "center" }}
                      >
                        En vous connectant vous accepter nos{" "}
                      </AppText>
                      <AppText
                        fontSize={12}
                        color="#239DE1"
                        fontWeight={400}
                        style={{ textAlign: "center" }}
                      >
                        conditions
                      </AppText>
                      <AppText
                        fontWeight={400}
                        color="#100D10"
                        fontSize={12}
                        style={{ textAlign: "center" }}
                      >
                        ,
                      </AppText>
                      <AppText fontSize={12} fontWeight={400} color="#239DE1">
                        Politique de confidentialité
                      </AppText>

                      <AppText fontWeight={400} color="#100D10" fontSize={12}>
                        , et{" "}
                      </AppText>
                      <AppText fontWeight={400} color="#239DE1" fontSize={12}>
                        utilisation de cookies
                      </AppText>
                    </View>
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
    height: "25%",
    justifyContent: "center",
  },
  footer: {
    width: "100%",
    height: "33%",
    justifyContent: "space-evenly",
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
