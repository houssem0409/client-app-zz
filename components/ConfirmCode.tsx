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
import { getProfileInfo, verifCode } from "../services/User.service";
import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";
import { onSocketConnect } from "../utils/socket/socketEvents";
import AppText from "./Buttons/AppText";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import * as Location from "expo-location";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";

const CELL_COUNT = 6;

interface props {
  phoneNumber: string;
  setShowError: (args: boolean) => void;
  setShowSuccess: (args: boolean) => void;
}

const ConfirmCode = ({ phoneNumber, setShowError }: props) => {
  const [showLoading, setShowLoading] = useState(false);
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const { setNetworkError, setScreenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);

  async function getLocation() {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return false;
    } else {
      return true;
    }
  }
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    getProfileInfo(phone, token)
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setNetworkError(true);
          setScreenRedirection("Autorisation");
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setProfileInfo(response.content.client);
          setLoading(false);
          if (!Boolean(response.content.client.Email)) {
            navigation.navigate("Register");
          } else {
            navigation.navigate("DrawerNavigation");
          }
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    const confirmedCode = () => {
      setShowLoading(false);
      if (value.length > 5) {
        setShowLoading(true);

        verifCode({ otp: value, phoneNumber: phoneNumber })
          .then((response) => {
            if (response.status == 500) {
              setNetworkError(true);
              setScreenRedirection("VerficationCode");
              return;
            }
            if (response.status == 200) {
              onSocketConnect();
              saveToSecureStorage("phoneNumber", phoneNumber);
              saveToSecureStorage("publicKey", response.content.publicKey);
              saveToSecureStorage("privateKey", response.content.privateKey);
              saveToSecureStorage("token", response.content.token);
              saveToSecureStorage(
                "accountStatus",
                response.content.AccountStatus
              );
              try {
                store.dispatch({
                  type: "accountStatusSlice/setStatus",
                  payload: { status: response.content.AccountStatus },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              setValue("");
              getLocation().then((response) => {
                if (!response) {
                  navigation.navigate("Autorisation");
                } else {
                  doGetProfileInfo();
                }
              });
            } else {
              setShowError(true);
              setValue("");
            }
            setShowLoading(false);
            setValue("");
          })
          .catch((error) => {
            console.log(error.message);
          });
      }
    };
    confirmedCode();
  }, [value]);
  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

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
