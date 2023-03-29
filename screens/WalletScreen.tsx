import React from "react";

import { Image, StyleSheet, View } from "react-native";

import { NavigationContext } from "@react-navigation/native";

import CustomHeader from "../components/headers/CustomHeader";

import { useSelector } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

const WalletScreen = () => {
  const navigation = React.useContext(NavigationContext);

  const walletSold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );

  const [showNotification, setshowNotification] =
    React.useState<boolean>(false);

  const handleReloadWalletClick = () =>
    navigation.navigate("RecieveFundsScreen");

  const handleSendFundsWalletClick = () =>
    navigation.navigate("SendFundsScreen");

  const handleHistoryIconClick = () => {
    navigation.navigate("TransactionsHistoryScreen");
  };

  const handleShowNotifClick = () => {
    // setshowNotification(true);
    // toast.show(" + 24.22 ", {
    //   type: "notification",
    //   data: {
    //     type: "success",
    //     description: "Le recharger fait avec succès",
    //     showCurrencyNextToTitle: true,
    //   },
    // });

    global?.toast.show(" - 24.22 ", {
      type: "notification",

      data: {
        type: "error",
        description: "Le recharger fait avec succès",
        showCurrencyNextToTitle: true,
      },
    });
  };

  const handleHideNotifClick = () => setshowNotification(false);
  function convertToShortNumber(num) {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(3) + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000).toFixed(1) + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000).toFixed(1) + "b";
    } else {
      return num.toString();
    }
  }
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
      <AppText
        onPress={handleShowNotifClick}
        style={{ textAlign: "center", marginTop: "10%" }}
        fontSize={18}
      >
        Solde
      </AppText>

      <View style={styles.walletDetailsContainer}>
        <View style={styles.walletMoneyContainer}>
          <AppText fontWeight={700} fontSize={70} numberOfLines={1}>
            {convertToShortNumber(walletSold)}
          </AppText>
          <AppText fontWeight={700} fontSize={30}>
            DT
          </AppText>
        </View>
        <AppText style={styles.walletDescriptionTextStyle}>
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
          fontSize={20}
          fontWeigth={700}
          style={styles.button}
          width="49%"
          withShadow={true}
          title="Recharger"
          onPress={handleReloadWalletClick}
        />
        <AppButton
          color={themeColors.yellowGold}
          textColor={themeColors.TextColor}
          fontSize={20}
          fontWeigth={700}
          width="49%"
          withShadow={true}
          title="Transférer"
          onPress={handleSendFundsWalletClick}
          style={styles.button}
        />
      </View>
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
    marginTop: 10,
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
    height: WINDOW_HEIGHT * 0.08,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    borderRadius: 5,
    color: "black",
    marginTop: 10,
    alignItems: "center",
  },
});

export default WalletScreen;
