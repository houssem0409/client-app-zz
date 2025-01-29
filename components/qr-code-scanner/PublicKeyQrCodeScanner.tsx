import React, { useState, useEffect, useContext } from "react";

import {
  View,
  StyleSheet,
  Dimensions,
  Keyboard,
  Pressable,
} from "react-native";

import { BarCodeScanner } from "expo-barcode-scanner";

import IconCard from "../cards/iconCard/IconCard";

import AnimatedLottieView from "lottie-react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import { AppContext } from "../../utils/Theme/ThemeContext";
import useAppStateListener from "../../utils/useAppStateListener";
import { NavigationContext } from "@react-navigation/native";

const { height: phoneHeigth, width: phoneWidth } = Dimensions.get("window");

export default function PublicKeyQrCodeScanner({
  setShowQrScanner,
  setPublicKey,
}) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [receiverPublicKey, setRecieverPublicKey] = useState<string>();

  const getCameraPermission = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    setHasPermission(status === "granted");
  };
  const { setIsBackground , isBackground} = useContext(AppContext);

  const handleBarCodeScanned = ({ data }) => {
    if (!data && !data.length) {
      return;
    }
    setScanned(true);
    setRecieverPublicKey(`${data}`);
  };

  const handleBackIconPress = () => {
    if (!setShowQrScanner) return;
    setShowQrScanner(false);
  };

  const handleRescanPress = () => setScanned(false);
  const navigation: any = React.useContext(NavigationContext);

  useEffect(() => {
    getCameraPermission();
    Keyboard.dismiss();
  }, []);
  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === 'active') {
    } else if (nextAppState === 'background') {
    }
    console.log(`App state changed to: ${nextAppState}`);
  };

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
        <View style={styles.headerIcon}>
          <IconCard
            style={styles.backIconStyle}
            iconName="chevron-back"
            color={themeColors.TextColor}
            size={26}
            onPress={handleBackIconPress}
          />
        </View>
        <View style={styles.headerTxt}>
          <AppText fontSize={16} fontWeight={600}>
            Veuillez scanner le code QR du récepteur
          </AppText>
        </View>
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
      {true && (
        <>
          <View style={styles.bottomIconsContainer}>
            <View style={styles.boxStyle} />
            <View style={styles.boxStyle}>
              <Pressable
                onPress={() => {
                  useAppStateListener(handleAppStateChange, false);

                  setIsBackground(false);
                  setShowQrScanner(false);
                  setPublicKey(receiverPublicKey);
                }}
              >
                {/* Valider */}
                <AnimatedLottieView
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
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
    alignContent: "center",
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
    height: "90%",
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
  headerIcon: {
    width: "30%",
    justifyContent: "center",
  },
  headerTxt: {
    width: "70%",
    justifyContent: "center",
  },
});
