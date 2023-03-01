import React from "react";

import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  View,
  Pressable,
  TouchableOpacity,
  Linking,
} from "react-native";

import IconCard from "../components/cards/iconCard/IconCard";

import CustomHeader from "../components/headers/CustomHeader";



import { useTranslation } from "react-i18next";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import QRCode from "react-native-qrcode-svg";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";

function RecieveFundsScreen(): React.ReactElement {



  const onShare = async () => {
    try {
      const result = await Share.share({
        message: "Runner App",
        url: "https://github.com/",
        title: "Runner App",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSharePress = () => {
    console.log("Clicked the share Icon in Recieve funds Screen");
    onShare();
  };

  const [publicKey, setPublicKey] = React.useState<string>();

  React.useEffect(() => {
    const getInitialRoute = async () => {
      const data = await getFromSecureStorage("publicKey");
      if (data) {
        console.log(JSON.parse(`{"publicKey": "${data}"}`));
        setPublicKey(`{"publicKey": ${data}}`);
      }
    };

    getInitialRoute();
    return () => {};
  }, []);

  const handleCreditCardPress = () => Linking.openURL("https://google.com");

  return (
    <View style={{ flex: 1, backgroundColor: themeColors.whiteColor }}>

     
      <CustomHeader title="Recevoir des fonds" />
      <View style={styles.contentContainer}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
        >
          <View style={styles.titleTextContainer}>
            <AppText style={styles.textCenter}>
              
                Laissez le caissier scanner votre code QR après avoir payé au magasin
              
              .
            </AppText>
            <AppText fontSize={12} style={styles.textCenter}>
              pour le prototype merci d'appuyer sur le code qr
            </AppText>
          </View>
          <View style={styles.codeQrContainer}>
            <QRCode
              value={publicKey}
              // logo={require("../../../assets/logo.png")}
              // logoSize={30}
              // logoBackgroundColor="transparent"
              size={250}
              color={themeColors.TextColor}
              ecl="L"
              backgroundColor={
                themeColors.whiteColor
              }
            />
          </View>
          <Pressable
            style={styles.shareTextContainer}
            onPress={handleSharePress}
            cancelable={true}
            hitSlop={8}
          >
            <AppText fontSize={18} style={styles.shareTextStyle}>
              Partager
            </AppText>
            <IconCard
              iconName="arrow-redo"
              color={themeColors.TextColor}
              size={26}
              disabled={true}
            />
          </Pressable>
        </ScrollView>
      </View>
      <View style={styles.buttonsContainer}>
        <AppText fontWeight={400}>Ou vous pouvez recharger via</AppText>
        <TouchableOpacity
          testID="credit-card-touchable"
          style={[
            styles.creditCardContainer,
            {
              backgroundColor: themeColors.grayCancelBgBtn,
            },
          ]}
          onPress={handleCreditCardPress}
        >
          <AppText fontSize={16}>Credit Card</AppText>
          <View style={styles.imagesContainer}>
            <Image
              source={require("../assets/visa.png")}
              style={styles.visaImageStyles}
            />
            <Image
              source={require("../assets/mastercard.png")}
              style={styles.mastercardImageStyles}
            />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: "center",
    padding: 20,
    flexBasis: "66%",
    justifyContent: "center",
    flex: 2,
  },
  titleTextContainer: {
    padding: 30,
  },
  textCenter: {
    textAlign: "center",
  },
  codeQrContainer: {
    alignItems: "center",
    marginTop: 15,
    justifyContent: "center",
  },
  codeQrImageStyles: {
    resizeMode: "contain",
    height: 250,
    width: 250,
  },
  shareTextContainer: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  shareTextStyle: {
    textAlign: "center",
    marginRight: 5,
  },
  buttonsContainer: {
    flex: 3,
    width: "100%",
    padding: 20,
  },
  creditCardContainer: {
    paddingHorizontal: 10,
    height: 60,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  imagesContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  visaImageStyles: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  mastercardImageStyles: {
    width: 33,
    height: 33,
    resizeMode: "contain",
  },
});

export default RecieveFundsScreen;
