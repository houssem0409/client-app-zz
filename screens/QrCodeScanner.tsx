import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Button, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { BarCodeScanner } from "expo-barcode-scanner";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";

export const QrCodeScanner = (): React.ReactElement => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarCodeScanned = () => {
    setScanned(true);
  };

  if (hasPermission === null) {
    return <AppText>Requesting for Camera Permission</AppText>;
  }
  if (hasPermission === false) {
    return <AppText>No Access to Camera</AppText>;
  }

  const navigation = React.useContext(NavigationContext);

  return (
    <View testID="qrCode-scanner-container-test-id">
      <Pressable
        testID="qrcode-scanner-go-back-btn-test-id"
        style={{
          height: "12%",
          width: "100%",
          justifyContent: "center",
          marginLeft: 10,
          marginTop: 20,
        }}
        onPress={() => navigation?.goBack()}
      >
        <Icon name="left" size={20} color="black" />
      </Pressable>
      <View
        testID="bar-code-scanner-test-id"
        style={[
          styles.container,
          {
            backgroundColor: themeColors.primaryColor,
          },
        ]}
      >
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
      </View>
      {scanned && (
        <Button title="Tap to Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    // flex: 2,
    height: "80%",
    justifyContent: "center",
  },
});
