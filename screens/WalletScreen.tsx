import React, { useContext, useState } from "react";

import { Image, Pressable, StyleSheet, View } from "react-native";

import { NavigationContext } from "@react-navigation/native";

import CustomHeader from "../components/headers/CustomHeader";

import { useSelector, useStore } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { Store } from "redux";
import { AppContext } from "../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import IconReload from "./../assets/IconReload.svg";
import ZZWalletIcon from "./../assets/ZZWalletIcon.svg";
import CoinText from "./../assets/CoinText.svg";
import useAppStateListener from "../utils/useAppStateListener";

const WalletScreen = () => {
  const navigation = React.useContext(NavigationContext);
  const [loadingMoney, setLoadingMoney] = useState(false);
  const walletSold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const { networkError, setNetworkError , isBackground } = useContext(AppContext);

  const store = useStore() as Store;

  const handleReloadWalletClick = () =>
    navigation.navigate("RecieveFundsScreen");

  const handleSendFundsWalletClick = () =>
    navigation.navigate("SendFundsScreen");

  const handleHistoryIconClick = () => {
    navigation.navigate("TransactionsHistoryScreen");
  };

  const gettWalletSolde = async (): Promise<void> => {
    setLoadingMoney(true);
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    
    getSolde({ publicKey: publicKey }, token, setNetworkError)
      .then((response) => {
        
        setLoadingMoney(false);
        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (response.success) {
          
          setLoadingMoney(false);
          let sold = response?.content?.sold;
              console.log("sold" , sold);
              
          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr --------------", error);
          }
        }
      })
      .catch((error) => {
        setLoadingMoney(false);

        console.log("error ------------", error);
      });
  };
  const doGetSold = () => {
    gettWalletSolde();
  };

  const [appStateMessage, setAppStateMessage] = useState('');



  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeColors.whiteColor,
      }}
    >
      <CustomHeader
        title="Wallet"
        thirdIcon={{
          iconName: "time-outline",
          iconColor: themeColors.yellowGold,
          onPress: handleHistoryIconClick,
        }}
      />
      {loadingMoney ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            alignContent: "center",
            alignSelf: "center",
            width: "100%",
            height: "100%",
          }}
        >
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/WalletMoneyLoad.json")}
            autoPlay
            loop
            style={styles.animationWalletLoad}
          />
        </View>
      ) : (
        <>
          <View style={styles.title}>
            <AppText
              style={{ textAlign: "center", color: "#000" }}
              fontSize={18}
              fontWeight={500}
              color="#000"
            >
              ZZ Coins
            </AppText>
            <Pressable onPress={() => doGetSold()}>
              <IconReload />
            </Pressable>
          </View>

          <View style={styles.walletDetailsContainer}>
            <View style={styles.walletMoneyContainer}>
              <ZZWalletIcon />
              {walletSold == 0 ? (
                <AppText fontWeight={600} fontSize={58} numberOfLines={1}>
                  <AppText fontSize={58} fontWeight={600}>
                    0
                    <AppText fontSize={46} fontWeight={500}>
                      ,000
                    </AppText>
                  </AppText>
                </AppText>
              ) : (
                <AppText fontWeight={600} fontSize={64} numberOfLines={1}>
                  <AppText fontSize={64} fontWeight={600}>
                    {walletSold.toFixed(3)}
                  </AppText>
                </AppText>
              )}
            </View>
            <AppText
              fontWeight={400}
              fontSize={11}
              style={styles.walletDescriptionTextStyle}
            >
              *les <CoinText /> sont vos points d'achat disponibles sur votre
              compte
            </AppText>
            <View style={{ flexDirection: "row", justifyContent: "center" }}>
              <ZZWalletIcon
                fontSize={18}
                height={15}
                width={18}
                style={{
                  justifyContent: "flex-end",
                  alignItems: "flex-end",
                  alignContent: "flex-end",
                }}
              />
              <AppText
                fontWeight={600}
                fontSize={11}
                style={styles.walletConversionText}
              >
                1 = 1dt
              </AppText>
            </View>
          </View>
          <View
            style={{
              height: "20%",
              width: "60%",
              alignSelf: "center",
              marginTop: 30,
              marginBottom: 30,
            }}
          >
            <Image
              style={{ height: "100%", width: "100%", resizeMode: "contain" }}
              source={require("./../assets/wallet-img.png")}
            />
            <AppText
              fontWeight={400}
              fontSize={14}
              style={styles.walletAvdTextStyle}
            >
              Vous pouvez recharger ou transférer vos crédits ici
            </AppText>
          </View>

          <View style={styles.buttonsContainer}>
            <AppButton
              color={themeColors.yellowGold}
              textColor={themeColors.whiteColor}
              fontSize={14}
              fontWeigth={600}
              style={styles.buttonRecharge}
              width="49%"
              withShadow={true}
              title="Recharger"
              onPress={handleReloadWalletClick}
            />
            <AppButton
              color={themeColors.yellowGold}
              textColor={themeColors.TextColor}
              fontSize={14}
              fontWeigth={600}
              width="49%"
              withShadow={true}
              title="Transférer"
              onPress={handleSendFundsWalletClick}
              style={styles.button}
            />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  notifContainer: {
    marginTop: 10,
  },
  walletMoneyContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 20,
    alignContent: "center",
    alignItems: "flex-end",
  },
  walletDescriptionTextStyle: {
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    width: "78%",
  },
  walletAvdTextStyle: {
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    width: "100%",
  },
  walletConversionText: {
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    alignContent: "center",
    height: 60,
  },
  walletDetailsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: "15%",
  },
  buttonsContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 3,
  },
  button: {
    justifyContent: "center",
    backgroundColor: themeColors.yellowGold,
    height: WINDOW_HEIGHT * 0.065,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 9,
    color: "black",
    marginTop: 10,
    alignItems: "center",
  },
  buttonRecharge: {
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    height: WINDOW_HEIGHT * 0.065,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 9,
    color: "black",
    marginTop: 10,
    alignItems: "center",
  },
  title: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  animationWalletLoad: {
    width: "65%",
    height: "50%",
  },
});

export default WalletScreen;
