import React, { useContext, useEffect, useState } from "react";

import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  View,
  Pressable,
  TouchableOpacity,
  Linking,
  Modal,
} from "react-native";

import IconCard from "../components/cards/iconCard/IconCard";

import CustomHeader from "../components/headers/CustomHeader";

import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import QRCode from "react-native-qrcode-svg";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import { handleSharePress } from "../utils";
import CheckOutPay from "../components/modals/CheckOutPay";
import RechargeSuccessModal from "../components/modals/RechargeSuccessfulModal";
import { useStripe } from "@stripe/stripe-react-native";
import { LinearGradient } from "expo-linear-gradient";

function RecieveFundsScreen(): React.ReactElement {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [country, setCountry] = useState("");
  const [displayRechargeRequest, setDisplayRechargeRequest] = useState(false);
  const [message , setMessage] = useState('')

  useEffect(() => {
    const initializePaymentSheet = async () => {
      if (!clientSecret) return;

      const { error } = await initPaymentSheet({
        paymentIntentClientSecret: clientSecret,
        merchantDisplayName: "Your App Name",
      });

      if (error) {
        console.error("Error initializing payment sheet:", error);
      }
    };

    if (clientSecret) {
      initializePaymentSheet();
    }
  }, [clientSecret]);
  const checkout = async () => {
    const { error } = await presentPaymentSheet();

    if (error) {
      console.error(`Error presenting payment sheet: ${error.message}`);
    } else {
      console.log("Payment successful!");
    }
  };



  const onShare = async () => {
    try {
      const result = await Share.share({
        message: "Client Pizzaie App",
        url: "https://github.com/",
        title: "Client App",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
          return;
        }
      } else if (result.action === Share.dismissedAction) {
        return;
      }
    } catch (error) {
      alert(error.message);
    }
  };

  const [publicKey, setPublicKey] = React.useState<string>();

  React.useEffect(() => {
    const getInitialRoute = async () => {
      const data = await getFromSecureStorage("publicKey");
      if (data) {
        setPublicKey(`${data}`);
      }
    };

    getInitialRoute();
    return () => {};
  }, []);

  const checkoutRecharge = () => {

  }

  // const handleCreditCardPress = () => Linking.openURL("https://google.com");
  const closeModal = () => {
    setShowModal(false);
  };
  const closeModalRechargeRquest = () => {
    setDisplayRechargeRequest(false);
  };
  const handleCreditCardPress = () => {
    setShowModal(true);
  };
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleOpenModal = () => {
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const getCountry = async () => {
    const country = await getFromSecureStorage("country");
    setCountry(country);
  };
  useEffect(() => {
    getCountry();
  }, []);

  const handleRequestRecharge = () => {
    setDisplayRechargeRequest(true);
  };

  // Use the hook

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
            <AppText fontSize={14} fontWeight={400} style={styles.textCenter}>
              Laissez le caissier scanner votre code QR après avoir payé au
              magasin .
            </AppText>
          </View>
          <View style={styles.codeQrContainer}>
            <QRCode
              value={publicKey}
              size={250}
              color={themeColors.TextColor}
              ecl="L"
              backgroundColor={themeColors.whiteColor}
            />
          </View>
          <Pressable
            style={styles.shareTextContainer}
            onPress={() => handleSharePress(publicKey)}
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
              backgroundColor: country != "Tunisia" && "#fff",
            },
          ]}
          onPress={() => handleRequestRecharge()}
        >
          <LinearGradient
            colors={["#C6F4E9", "#FFFFFF"]}
            start={{ x: 0, y: 0 }} // start from left
            end={{ x: 1, y: 0 }} // end at right
            style={{
              width: "100%",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 5,
              paddingHorizontal: 10,
              alignItems: "center",
              borderRadius: 9,
              height: 50,
            }}
          >
            <AppText fontSize={16} fontWeight={500}>
              Demande de Recharge
            </AppText>
          </LinearGradient>
        </TouchableOpacity>
        {country != "Tunisia" ? (
          <TouchableOpacity
            testID="credit-card-touchable"
            style={[
              styles.creditCardContainer,
              {
                backgroundColor: country != "Tunisia" && "#fff",
              },
            ]}
            onPress={handleCreditCardPress}
            disabled={country == "Tunisia" ? true : false}
          >
            <LinearGradient
              colors={["#C6F4E9", "#FFFFFF"]}
              start={{ x: 0, y: 0 }} // start from left
              end={{ x: 1, y: 0 }} // end at right
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 5,
                paddingHorizontal: 10,
                alignItems: "center",
                borderRadius: 9,
              }}
            >
              <AppText fontSize={16} fontWeight={500}>
                Credit Card
              </AppText>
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
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            testID="credit-card-touchable"
            style={[
              styles.creditCardContainer,
              {
                backgroundColor: country != "Tunisia" && "#fff",
                opacity: 0.5,
              },
            ]}
            onPress={handleCreditCardPress}
            disabled={country == "Tunisia" ? true : false}
          >
            <AppText fontSize={16} fontWeight={500}>
              Credit Card
            </AppText>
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
        )}
      </View>
      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <CheckOutPay
          onClose={closeModal}
          onRecharge={checkout}
          setModalIsVisible={setIsModalVisible}
          rechargeRequest={displayRechargeRequest}
          setMessage={setMessage}

        />
      </Modal>
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <RechargeSuccessModal
          visible={isModalVisible}
          onClose={handleCloseModal}
          message={message}
        />
      </Modal>
      <Modal
        visible={displayRechargeRequest}
        transparent={true}
        animationType="fade"
        testID="ModalPicker"
      >
        <CheckOutPay
          onClose={closeModalRechargeRquest}
          onRecharge={checkoutRecharge}
          setModalIsVisible={setIsModalVisible}
          rechargeRequest={displayRechargeRequest}
          setMessage={setMessage}
        />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: "center",
    padding: 20,
    flexBasis: "65%",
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
    height: "35%",
    width: "100%",
    padding: 20,
  },
  creditCardContainer: {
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
