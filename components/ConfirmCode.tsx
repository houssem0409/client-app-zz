import { NavigationContext } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, StyleSheet, View } from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import Spinner from "react-native-loading-spinner-overlay/lib";
import { verifCode } from "../services/User.service";
import saveToSecureStorage from "../utils/secure-storage/saveToSecureStorage";
import { onSocketConnect } from "../utils/socket/socketEvents";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import { useStore } from "react-redux";

import { Store } from "redux";
const CELL_COUNT = 6;

interface props {
  phoneNumber: string;
}

const ConfirmCode = ({ phoneNumber }: props) => {
  const [showError, setShowError] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [showLoading, setShowLoading] = useState(false);
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const store = useStore() as Store;

  const navigation: any = React.useContext(NavigationContext);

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

  useEffect(() => {
    const confirmedCode = () => {
      setShowLoading(false);
      if (value.length > 5) {
        setShowLoading(true);

        verifCode({ otp: value, phoneNumber: phoneNumber })
          .then((response) => {
            if (response.status == 200) {
              onSocketConnect();

              setShowSuccess(true);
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
                  payload: { status: "Valid" },
                });
              } catch (error) {
                console.log(
                  "errorrrr ------------------------------------",
                  error
                );
              }
              setValue("");
              navigation.navigate("Autorisation");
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

  return (
    <SafeAreaView testID="ConfirmCode-test-id" style={styles.root}>
      <Spinner
        visible={showLoading}
        textContent={"Loading..."}
        textStyle={styles.spinnerTextStyle}
      />
      {showSuccess ? successMessage(phoneNumber) : null}
      {showError ? errorMessage(phoneNumber) : null}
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
    borderColor: "#000",
    textAlignVertical: "center",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});

export default ConfirmCode;
