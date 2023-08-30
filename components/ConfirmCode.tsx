import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import Spinner from "react-native-loading-spinner-overlay/lib";
import { registerToNotifications, validateOtpWithDeviceToken, verifCode } from "../services/User.service";
import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";
import AppText from "./Buttons/AppText";
import { useStore } from "react-redux";

import { Store } from "redux";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { ENV_MODE, PHONE_NUMBER, PRIVATE, PUBLIC_KEY, TOKEN } from "@env";
import { SecureStorageVariablesEnum } from "../utils/secure-storage/secureStorageVariables";
import * as Notifications from "expo-notifications";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDkuuHHnjKSuIhTqZl9XM_4BQ9xZF-gTVE",

  authDomain: "pizzai-edbc9.firebaseapp.com",

  projectId: "pizzai-edbc9",

  storageBucket: "pizzai-edbc9.appspot.com",

  messagingSenderId: "383593695669",

  appId: "1:383593695669:web:1cd3e853a497b0145931fc",

  measurementId: "G-YRX2BBHVYP",
};

initializeApp(firebaseConfig);
const CELL_COUNT = 6;

interface props {
  phoneNumber: string;
  setShowError: (args: boolean) => void;
  setShowSuccess: (args: boolean) => void;
  setErrorMessage: (args: string) => void;
}

const ConfirmCode = ({ phoneNumber, setShowError, setErrorMessage }: props) => {
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [value, setValue] = useState<string>("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [myDeviceToken , setMyDeviceToken] = useState()
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const { setNetworkError, setScreenRedirection, currentStatusLocation } =
    React.useContext(AppContext) as AppContextType;
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);

  //**register for push notification getting token device */

  async function registerForPushNotificationsAsync(): Promise<{
    deviceToken: string;
  }> {
    initializeApp(firebaseConfig);

    try {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: false,
          shouldSetBadge: false,
        }),
      });
      const deviceToken =
        finalStatus === "granted"
          ? (await Notifications.getDevicePushTokenAsync()).data
          : "";
       setMyDeviceToken(deviceToken)
      return { deviceToken };
    } catch (error) {
      console.log("error", error);
    }
  }
  /********************************************** */

  /**action notif for sending the token and the phone number  */
  const actionNotif = (
    phoneNumber: string,
    completed?: boolean,
    firstTime?: boolean
  ): void => {
    registerForPushNotificationsAsync()
      .then((token) => {
        // You can store the token for later use or send it to your server
        registerToNotifications({
          deviceToken: token.deviceToken,
          phoneNumber: phoneNumber,
        })
          .then(async (response) => {
            if (response.status == 500) {
              setShowLoading(false);
              setNetworkError(true);
              return;
            }
            if (!response.success) {
              setShowError(true);
              setShowLoading(false);
              setErrorMessage(response.message);
              return;
            }
            if (response.success) {
              console.log(response);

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
                try {
                  store.dispatch({
                    type: "completedProfileSlice/setCompleted",
                  });
                } catch (error) {
                  console.log("error redux store", error);
                }
                await saveToSecureStorage("accountStatus", "Valid");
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

                if (firstTime) {
                  navigation.navigate("OnBoardingScreens");
                  return;
                } else {
                  if (!currentStatusLocation) {
                    navigation.navigate("Autorisation");
                    return;
                  }

                  if (!Boolean(completed)) {
                    navigation.navigate("Register");
                  } else {
                    navigation.navigate("DrawerNavigation");
                  }
                }
                return;
              }
              if (firstTime) {
                navigation.navigate("OnBoardingScreens");
                return;
              } else {
                if (!currentStatusLocation) {
                  navigation.navigate("Autorisation");
                  return;
                }
                if (!Boolean(completed)) {
                  navigation.navigate("Register");
                } else {
                  navigation.navigate("DrawerNavigation");
                }
              }
            }
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  //******************************************************** */
  
  useEffect(() => {
    const confirmedCode = async (): Promise<void> => {
      if (value.length > 5) {
        setShowLoading(true);
        if (ENV_MODE == "DEV") {
          setValue("");
          actionNotif("58621294", true, true);
          return;
        }

        validateOtpWithDeviceToken({ otp: value, phoneNumber: phoneNumber , deviceToken : myDeviceToken  })
        .then(async (response) => {
          console.log("response ===" , response);
          
          if (response.status == 500) {
            setShowLoading(false);
            setNetworkError(true);
            setScreenRedirection("VerficationCode");
            return;
          }
          if (response.status == 200) {
            
            await saveToSecureStorage(
              SecureStorageVariablesEnum.PHONE_NUMBER,
              response.content.phoneNumber
            );

            await saveToSecureStorage(
              SecureStorageVariablesEnum.PUBLIC_KEY,
              response.content.publicKey
            );
            await saveToSecureStorage(
              SecureStorageVariablesEnum.PRIVATE_KEY,
              response.content.privateKey
            );
            await saveToSecureStorage(
              SecureStorageVariablesEnum.TOKEN,
              response.content.token
            );
            if (response.content.isCompleted) {
              try {
                store.dispatch({
                  type: "completedProfileSlice/setCompleted",
                });
              } catch (error) {
                console.log("error redux store", error);
              }
            } else {
              try {
                store.dispatch({
                  type: "completedProfileSlice/unsetCompleted",
                });
              } catch (error) {
                console.log("error redux store", error);
              }
            }

            if (response.content.firstTime) {
              try {
                store.dispatch({
                  type: "firstTimeConnectSlice/setFirstTime",
                });
              } catch (error) {
                console.log("error redux store", error);
              }
            } else {
              try {
                store.dispatch({
                  type: "firstTimeConnectSlice/unsetFirstTime",
                });
              } catch (error) {
                console.log("error redux store", error);
              }
            }

            await saveToSecureStorage(
              "accountStatus",
              response.content.AccountStatus
            );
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
            // actionNotif(
            //   phoneNumber,
            //   response.content.isCompleted,
            //   response.content.firstTime
            // );
            if (response.content.firstTime) {
              navigation.navigate("OnBoardingScreens");
              return;
            } else {
              if (!currentStatusLocation) {
                navigation.navigate("Autorisation");
                return;
              }
              if (!Boolean(response.content.isCompleted)) {
                navigation.navigate("Register");
              } else {
                navigation.navigate("DrawerNavigation");
              }
            }
          } else {
            setShowError(true);
            setErrorMessage(response.message);
            setValue("");
          }
          setShowLoading(false);
          setValue("");
        })
        .catch((error) => {
          console.log(error.message);
          setShowLoading(false);
        });

        // verifCode({ otp: value, phoneNumber: phoneNumber  })
        //   .then(async (response) => {
        //     if (response.status == 500) {
        //       setShowLoading(false);
        //       setNetworkError(true);
        //       setScreenRedirection("VerficationCode");
        //       return;
        //     }
        //     if (response.status == 200) {
        //       await saveToSecureStorage(
        //         SecureStorageVariablesEnum.PHONE_NUMBER,
        //         response.content.phoneNumber
        //       );

        //       await saveToSecureStorage(
        //         SecureStorageVariablesEnum.PUBLIC_KEY,
        //         response.content.publicKey
        //       );
        //       await saveToSecureStorage(
        //         SecureStorageVariablesEnum.PRIVATE_KEY,
        //         response.content.privateKey
        //       );
        //       await saveToSecureStorage(
        //         SecureStorageVariablesEnum.TOKEN,
        //         response.content.token
        //       );
        //       if (response.content.isCompleted) {
        //         try {
        //           store.dispatch({
        //             type: "completedProfileSlice/setCompleted",
        //           });
        //         } catch (error) {
        //           console.log("error redux store", error);
        //         }
        //       } else {
        //         try {
        //           store.dispatch({
        //             type: "completedProfileSlice/unsetCompleted",
        //           });
        //         } catch (error) {
        //           console.log("error redux store", error);
        //         }
        //       }

        //       if (response.content.firstTime) {
        //         try {
        //           store.dispatch({
        //             type: "firstTimeConnectSlice/setFirstTime",
        //           });
        //         } catch (error) {
        //           console.log("error redux store", error);
        //         }
        //       } else {
        //         try {
        //           store.dispatch({
        //             type: "firstTimeConnectSlice/unsetFirstTime",
        //           });
        //         } catch (error) {
        //           console.log("error redux store", error);
        //         }
        //       }

        //       await saveToSecureStorage(
        //         "accountStatus",
        //         response.content.AccountStatus
        //       );
        //       setShowLoading(false);
        //       try {
        //         store.dispatch({
        //           type: "accountStatusSlice/setStatus",
        //           payload: { status: "Valid" },
        //         });
        //       } catch (error) {
        //         console.log(
        //           "errorrrr ------------------------------------",
        //           error
        //         );
        //       }
        //       try {
        //         store.dispatch({
        //           type: "accountStatusSlice/setStatus",
        //           payload: { status: "Valid" },
        //         });
        //       } catch (error) {
        //         console.log(
        //           "errorrrr ------------------------------------",
        //           error
        //         );
        //       }
        //       actionNotif(
        //         phoneNumber,
        //         response.content.isCompleted,
        //         response.content.firstTime
        //       );
        //     } else {
        //       setShowError(true);
        //       setErrorMessage(response.message);
        //       setValue("");
        //     }
        //     setShowLoading(false);
        //     setValue("");
        //   })
        //   .catch((error) => {
        //     console.log(error.message);
        //     setShowLoading(false);
        //   });
      }
    };
    confirmedCode();
  }, [value]);


  useEffect(() => {
    registerForPushNotificationsAsync()
    .then((token : any) => { 
      setMyDeviceToken(token.deviceToken)
     } ).catch((error) => {
      console.log(error);
      
     })}, [])

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{
        justifyContent: "center",
        flex: 1,
      }}
    >
      <SafeAreaView testID="ConfirmCode-test-id" style={styles.root}>
        <Spinner
          visible={showLoading}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        />
        <AppText fontSize={16} fontWeight={600} style={{ textAlign: "center" }}>
          Entrer le code de verification
        </AppText>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
      </SafeAreaView>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  codeFieldRoot: { marginTop: 20 },
  cell: {
    width: 45,
    height: 60,
    lineHeight: 38,
    fontSize: 24,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: "#00000030",
    textAlign: "center",
    justifyContent: "center",
    textAlignVertical: "center",
  },
  focusCell: {
    textAlign: "center",
    borderColor: "#FF0909",
    textAlignVertical: "center",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});

export default ConfirmCode;
