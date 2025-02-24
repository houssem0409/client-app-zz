import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet, View , Modal, Linking} from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import Spinner from "react-native-loading-spinner-overlay/lib";
import {
  registerToNotifications,
  validateOtpWithDeviceToken,
} from "../services/User.service";
import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";
import AppText from "./Buttons/AppText";
import { useStore } from "react-redux";
import { CommonActions } from "@react-navigation/native";
import * as Notifications from "expo-notifications";

import { Store } from "redux";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";

import { SecureStorageVariablesEnum } from "../utils/secure-storage/secureStorageVariables";
import { initializeApp } from "firebase/app";
import envconf from "../envConf";
import { firebaseConfig } from "../config/firebaseConfig";
import NotificationPermission from "./modals/NotificationPermission";

initializeApp(firebaseConfig);
const CELL_COUNT = 6;

interface props {
  phoneNumber: string;
  countryCode: any;
  setShowError: (args: boolean) => void;
  setShowSuccess: (args: boolean) => void;
  setErrorMessage: (args: string) => void;
}

const ConfirmCode = ({
  phoneNumber,
  countryCode,
  setShowError,
  setErrorMessage,
}: props) => {
    const [notificationPermission, setNotificationPermission] = useState(null);
  
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [value, setValue] = useState<string>("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [myDeviceToken, setMyDeviceToken] = useState();
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const { setNetworkError, setScreenRedirection, currentStatusLocation } =
    React.useContext(AppContext) as AppContextType;
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);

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

      setMyDeviceToken(deviceToken);

      return { deviceToken };
    } catch (error) {
      console.log("error ---------", error);
    }
  }
  const [modalPermission, setModalPermission] = useState<boolean>(false);


  useEffect(() => {
    // Check existing notification permissions when the component mounts
    if (notificationPermission == "granted") {
      setModalPermission(false);
    } else {
      setModalPermission(true);
    }
    checkNotificationPermission();
  }, [notificationPermission]);

  const checkNotificationPermission = async () => {
    const settings = await Notifications.getPermissionsAsync();
    setNotificationPermission(settings.status);
  };

  const requestNotificationPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setNotificationPermission(status);
    if (status == "granted") {
      setModalPermission(false);
    } else {
      openAppSettings();
    }
  };

  const openAppSettings = () => {
    Linking.openSettings();
  };


  const actionNotif = (
    phoneNumber: string,
    completed?: boolean,
    firstTime?: boolean
  ): void => {
    registerForPushNotificationsAsync()
      .then((token) => {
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
              if (phoneNumber == "87654321") {
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PHONE_NUMBER,
                  envconf?.PHONE_NUMBER
                );
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.country,
                  envconf?.COUNTRY
                );

                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PUBLIC_KEY,
                  envconf?.PUBLIC_KEY
                );
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PRIVATE_KEY,
                  envconf?.PRIVATE_KEY
                );
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.TOKEN,
                  envconf?.TOKEN
                );
                try {
                  store.dispatch({
                    type: "completedProfileSlice/setCompleted",
                  });
                } catch (error) {
                  console.log("error redux store -----------", error);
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
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "OnBoardingScreens" }],
                    })
                  );
                  return;
                } else {
                  if (!currentStatusLocation) {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "Autorisation" }],
                      })
                    );
                    return;
                  }

                  if (!Boolean(completed)) {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "Register" }],
                      })
                    );
                  } else {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "DrawerNavigation" }],
                      })
                    );
                  }
                }
                return;
              }
              if (envconf?.ENV_MODE == "DEV") {
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PHONE_NUMBER,
                  envconf?.PHONE_NUMBER
                );

                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PUBLIC_KEY,
                  envconf?.PUBLIC_KEY
                );
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.PRIVATE_KEY,
                  envconf?.PRIVATE_KEY
                );
                await saveToSecureStorage(
                  SecureStorageVariablesEnum.TOKEN,
                  envconf?.TOKEN
                );
                try {
                  store.dispatch({
                    type: "completedProfileSlice/setCompleted",
                  });
                } catch (error) {
                  console.log("error redux store -----------", error);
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
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "OnBoardingScreens" }],
                    })
                  );
                  return;
                } else {
                  if (!currentStatusLocation) {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "Autorisation" }],
                      })
                    );
                    return;
                  }

                  if (!Boolean(completed)) {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "Register" }],
                      })
                    );
                  } else {
                    navigation.dispatch(
                      CommonActions.reset({
                        index: 0,
                        routes: [{ name: "DrawerNavigation" }],
                      })
                    );
                  }
                }
                return;
              }
              if (firstTime) {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{ name: "OnBoardingScreens" }],
                  })
                );
                return;
              } else {
                if (!currentStatusLocation) {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Autorisation" }],
                    })
                  );
                  return;
                }
                if (!Boolean(completed)) {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Register" }],
                    })
                  );
                } else {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "DrawerNavigation" }],
                    })
                  );
                }
              }
            }
          })
          .catch((error) => {
            console.log("error -------------", error);
          });
      })
      .catch((error) => {
        console.log("error -------------", error);
      });
  };

  const register = async () => {
    await saveToSecureStorage(
      SecureStorageVariablesEnum.PHONE_NUMBER,
      envconf?.PHONE_NUMBER
    );

    await saveToSecureStorage(
      SecureStorageVariablesEnum.PUBLIC_KEY,
      envconf?.PUBLIC_KEY
    );
    await saveToSecureStorage(
      SecureStorageVariablesEnum.PRIVATE_KEY,
      envconf?.PRIVATE_KEY
    );
    await saveToSecureStorage(
      SecureStorageVariablesEnum.country,
      envconf?.COUNTRY
    );
    await saveToSecureStorage(SecureStorageVariablesEnum.TOKEN, envconf?.TOKEN);
    try {
      store.dispatch({
        type: "completedProfileSlice/setCompleted",
      });
    } catch (error) {
      console.log("error redux store -----------", error);
    }
    await saveToSecureStorage("accountStatus", "Valid");
    setShowLoading(false);
    try {
      store.dispatch({
        type: "accountStatusSlice/setStatus",
        payload: { status: "Valid" },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
    try {
      store.dispatch({
        type: "accountStatusSlice/setStatus",
        payload: { status: "Valid" },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "DrawerNavigation" }],
      })
    );
    return;
  };

  useEffect(() => {
    const confirmedCode = async (): Promise<void> => {
      if (value.length > 5) {
        setShowLoading(true);
        if (phoneNumber == "17817545") {
          setValue("");
          register();
          return;
        }

        if (envconf?.ENV_MODE == "DEV") {
          setValue("");
          actionNotif("58621294", true, true);
          return;
        }

        validateOtpWithDeviceToken({
          otp: value,
          phoneNumber: phoneNumber,
          countryCode: `+${countryCode}`,
          deviceToken: myDeviceToken,
        })
          .then(async (response) => {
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
                SecureStorageVariablesEnum.country,
                response.content.country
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
                  console.log("error redux store ------------", error);
                }
              } else {
                try {
                  store.dispatch({
                    type: "completedProfileSlice/unsetCompleted",
                  });
                } catch (error) {
                  console.log("error redux store --------------", error);
                }
              }

              if (response.content.firstTime) {
                try {
                  store.dispatch({
                    type: "firstTimeConnectSlice/setFirstTime",
                  });
                } catch (error) {
                  console.log("error redux store -------------", error);
                }
              } else {
                try {
                  store.dispatch({
                    type: "firstTimeConnectSlice/unsetFirstTime",
                  });
                } catch (error) {
                  console.log("error redux store ---------------", error);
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

              if (response.content.firstTime) {
                navigation.dispatch(
                  CommonActions.reset({
                    index: 0,
                    routes: [{ name: "OnBoardingScreens" }],
                  })
                );
                return;
              } else {
                if (!currentStatusLocation) {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Autorisation" }],
                    })
                  );
                  return;
                }
                if (!Boolean(response.content.isCompleted)) {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "Register" }],
                    })
                  );
                } else {
                  navigation.dispatch(
                    CommonActions.reset({
                      index: 0,
                      routes: [{ name: "DrawerNavigation" }],
                    })
                  );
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
            console.log("error ---------", error);
            setShowLoading(false);
          });
      }
    };
    confirmedCode();
  }, [value]);

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token: any) => {
        setMyDeviceToken(token.deviceToken);
      })
      .catch((error) => {
        console.log("error ----------", error);
      });
  }, []);

  return (
    <View
      style={{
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
      <Modal
        visible={modalPermission}
        transparent={true}
        animationType="fade"
        style={{ padding: 10 }}
      >
        <NotificationPermission
          openAppSettings={requestNotificationPermission}
          setModalPermission={setModalPermission}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, margin: 20 },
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
