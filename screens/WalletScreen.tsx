import React from "react";

import { Dimensions, StyleSheet, View } from "react-native";

import { NavigationContext } from "@react-navigation/native";

import CustomHeader from "../components/headers/CustomHeader";

import { useSelector } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";

const { height: phoneHeigth, width: phoneWidth } = Dimensions.get("window");

const WalletScreen = () => {
  const navigation = React.useContext(NavigationContext);

  const walletSold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  console.log("solde wallet ===  >", walletSold);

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

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeColors.grayBorderInput,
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
        style={{ textAlign: "center", marginTop: 50 }}
      >
        Show notif
      </AppText>

      <View style={styles.walletDetailsContainer}>
        <View style={styles.walletMoneyContainer}>
          <AppText fontWeight={700} fontSize={70} numberOfLines={1}>
            {walletSold.toFixed(3)}
          </AppText>
          <AppText fontWeight={700} fontSize={30}>
            DT
          </AppText>
        </View>
        <AppText style={styles.walletDescriptionTextStyle}>
          Vous pouvez recharger ou transférer vos crédits ici
        </AppText>
      </View>

      <View style={styles.buttonsContainer}>
        <AppButton
          withShadow={true}
          width="49%"
          title="Recharger"
          onPress={handleReloadWalletClick}
        />
        <AppButton
          withShadow={true}
          width="49%"
          title="Transférer"
          onPress={handleSendFundsWalletClick}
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
    flex: 2,
    justifyContent: "center",
    alignItems: "center",
    flexBasis: "52%",
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    flex: 3,
  },
});

export default WalletScreen;
