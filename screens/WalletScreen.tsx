import React, { useContext, useState } from "react";

import { Image, Pressable, StyleSheet, View } from "react-native";

import { NavigationContext } from "@react-navigation/native";

import CustomHeader from "../components/headers/CustomHeader";

import { useSelector, useStore } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import { convertToShortNumber } from "../utils";
import ReloadIcon from "react-native-vector-icons/AntDesign";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { Store } from "redux";
import { AppContext } from "../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";

const WalletScreen = () => {
  const navigation = React.useContext(NavigationContext);
  const [loadingMoney, setLoadingMoney] = useState(false);
  const walletSold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const { networkError, setNetworkError } = useContext(AppContext);

  const store = useStore() as Store;

  const handleReloadWalletClick = () =>
    navigation.navigate("RecieveFundsScreen");

  const handleSendFundsWalletClick = () =>
    navigation.navigate("SendFundsScreen");

  const handleHistoryIconClick = () => {
    navigation.navigate("TransactionsHistoryScreen");
  };

  const handleShowNotifClick = () => {
    // global?.toast.show(" - 24.22 ", {
    //   type: "notification",

    //   data: {
    //     type: "error",
    //     description: "Le recharger fait avec succès",
    //     showCurrencyNextToTitle: true,
    //   },
    // });
  };
  const gettWalletSolde = async (): Promise<void> => {
    setLoadingMoney(true);
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
        if (response.status == 500) {
          setLoadingMoney(false);
          setNetworkError(true);
          return;
        }
        if (response.success) {
          setLoadingMoney(false);
          let sold = response?.content?.sold;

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
        console.log("error ------------", error);
      });
  };
  const doGetSold = () => {
    gettWalletSolde();
  };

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
        <AnimatedLottieView
          source={require("./../assets/lottie-animations/WalletMoneyLoad.json")}
          autoPlay
          loop
          style={styles.animationWalletLoad}
        />
      ) : (
        <>
          <View style={styles.title}>
            <AppText
              onPress={handleShowNotifClick}
              style={{ textAlign: "center", marginTop: "10%" }}
              fontSize={18}
              fontWeight={400}
            >
              Solde
            </AppText>
            <Pressable
              style={{ marginTop: "10%", marginLeft: 15 }}
              onPress={() => doGetSold()}
            >
              <ReloadIcon name="reload1" size={22} />
            </Pressable>
          </View>

          <View style={styles.walletDetailsContainer}>
            <View style={styles.walletMoneyContainer}>
              {walletSold == 0 ? (
                <AppText fontWeight={600} fontSize={70} numberOfLines={1}>
                  <AppText fontSize={72} fontWeight={600}>
                    0
                    <AppText fontSize={50} fontWeight={500}>
                      ,000
                    </AppText>
                  </AppText>
                </AppText>
              ) : (
                <AppText fontWeight={600} fontSize={70} numberOfLines={1}>
                  <AppText fontSize={66} fontWeight={600}>
                    {walletSold.toFixed(3)}
                  </AppText>
                </AppText>
              )}
              <AppText fontWeight={600} fontSize={30}>
                DT
              </AppText>
            </View>
            <AppText
              fontWeight={400}
              fontSize={14}
              style={styles.walletDescriptionTextStyle}
            >
              Vous pouvez recharger ou transférer vos crédits ici
            </AppText>
          </View>
          <View
            style={{
              height: "20%",
              width: "60%",
              alignSelf: "center",
              marginTop: 30,
            }}
          >
            <Image
              style={{ height: "100%", width: "100%", resizeMode: "contain" }}
              source={require("./../assets/wallet-img.png")}
            />
          </View>

          <View style={styles.buttonsContainer}>
            <AppButton
              color={themeColors.yellowGold}
              textColor={themeColors.TextColor}
              fontSize={14}
              fontWeigth={600}
              style={styles.button}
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
  },
  walletDescriptionTextStyle: {
    textAlign: "center",
    marginVertical: 15,
    width: "50%",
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
  title: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  animationWalletLoad: {
    alignSelf: "center",
    justifyContent: "center",
    height: "100%",
    width: "70%",
  },
});

export default WalletScreen;
