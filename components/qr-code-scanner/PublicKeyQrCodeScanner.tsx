import React, { useState, useEffect } from "react";

import {
  View,
  StyleSheet,
  Dimensions,
  Keyboard,
  Pressable,
} from "react-native";

import { NavigationContext } from "@react-navigation/native";

import { BarCodeScanner } from "expo-barcode-scanner";

import IconCard from "../cards/iconCard/IconCard";


import AnimatedLottieView from "lottie-react-native";
import { useTranslation } from "react-i18next";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

const { height: phoneHeigth, width: phoneWidth } = Dimensions.get("window");

export default function PublicKeyQrCodeScanner({
  setShowQrScanner,
  setPublicKey,
}) {

  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [receiverPublicKey, setRecieverPublicKey] = useState();

  const getCameraPermission = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    setHasPermission(status === "granted");
  };

  const handleBarCodeScanned = ({ type, data }) => {
    const recieverPublicKey = JSON.parse(data).publicKey;
    if (!data && !data.length) {
      return;
    }
    setScanned(true);
    setRecieverPublicKey(recieverPublicKey);
    console.log("Data from QR code scanner", recieverPublicKey);
  };

  // if (hasPermission === null) {
  //   return <Text>Requesting for Camera Permission</Text>;
  // }
  // if (hasPermission === false) {
  //   return <Text>No Access to Camera</Text>;
  // }

  const navigation = React.useContext(NavigationContext);

  const { t } = useTranslation();

  const handleBackIconPress = () => {
    if (!setShowQrScanner) return;
    setShowQrScanner(false);
  };

  const handleRescanPress = () => setScanned(false);

  useEffect(() => {
    getCameraPermission();
    Keyboard.dismiss();
  }, []);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: themeColors.whiteColor,
        },
      ]}
    >
      <View style={styles.headerContainer}>
        <IconCard
          style={styles.backIconStyle}
          iconName="chevron-back"
          color={themeColors.TextColor}
          size={26}
          onPress={handleBackIconPress}
        />
        <AppText fontSize={16} fontWeight={700}>
          Veuillez scanner le code QR du récepteur
        </AppText>
      </View>

      {hasPermission ? (
        <>
          <View
            style={[
              styles.midContentContainer,
              {
                backgroundColor: themeColors.whiteColor,
              },
            ]}
          >
            <View
              style={[
                styles.qrSquareContainer,
                {
                  borderColor: themeColors.TextColor,
                },
              ]}
            />
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={[
                styles.cameraContainer,
                {
                  backgroundColor: themeColors.primaryColor,
                },
              ]}
            />
          </View>
        </>
      ) : (
        <View
          style={[
            styles.midContentContainer,
            {
              backgroundColor: themeColors.whiteColor,
              justifyContent: "center",
              alignItems: "center",
            },
          ]}
        >
          <AppText>Please make sure to give permission to camera</AppText>
        </View>
      )}
      {scanned && (
        <>
          <View style={styles.bottomIconsContainer}>
            <View style={styles.boxStyle} />
            <View style={styles.boxStyle}>
              <Pressable
                onPress={() => {
                  setShowQrScanner(false);
                  setPublicKey(receiverPublicKey);
                }}
              >
                <AnimatedLottieView
                  autoSize={true}
                  autoPlay
                  source={require("../../assets/lottie-animations/check.json")}
                  loop={false}
                  style={styles.lottieCheckStyle}
                />
              </Pressable>
            </View>
            <View style={[styles.boxStyle, { top: -26 }]}>
              <IconCard iconName="sync" size={30} onPress={handleRescanPress} />
            </View>
          </View>
        </>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 9999,
    height: phoneHeigth,
    width: phoneWidth,
    alignSelf: "center",
    top: -56,
  },
  headerContainer: {
    height: 56,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  backIconStyle: {
    position: "absolute",
    left: 10,
  },
  midContentContainer: {
    height: phoneHeigth * 0.75,
    width: "100%",
    justifyContent: "center",
  },
  qrSquareContainer: {
    backgroundColor: "transparent",
    position: "absolute",
    justifyContent: "center",
    alignSelf: "center",
    zIndex: 1,
    height: "60%",
    borderWidth: 2,
    borderStyle: "dashed",
    borderRadius: 12,
    width: "80%",
  },
  cameraContainer: {
    width: phoneWidth,
    height: "100%",
    justifyContent: "center",
  },
  bottomIconsContainer: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 8,
  },
  boxStyle: {
    flex: 1,
    alignItems: "center",
  },
  lottieCheckStyle: {
    width: 120,
    height: 120,
    top: -14,
  },
});
