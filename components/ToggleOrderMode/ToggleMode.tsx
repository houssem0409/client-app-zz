import React from "react";
import { Pressable, View, StyleSheet, Animated } from "react-native";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import { NavigationContext } from "@react-navigation/native";
import IconDelivery from "react-native-vector-icons/MaterialIcons";
import IconPickup from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../../utils/Theme/Colors";
function ToggleMode({
  orderState,
  setModalSwitch,
  storeSelected,
  setChooseStore,
  inBasket,
  inBasketChoose,
  setInBasketChoose,
  loadingPayment
}: any) {
  const navigation: any = React.useContext(NavigationContext);
  const { sellingType, toggleSwitch, translateX, toggleSwitchInBasket } =
    React.useContext(AppContext) as AppContextType;
  return (
    <Pressable
      style={{
        height: 35,
        alignSelf: "center",
        backgroundColor: "#fff",
        borderRadius: 18,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
      onPress={() =>
        inBasket
          ? toggleSwitchInBasket(setChooseStore, setInBasketChoose)
          : toggleSwitch(orderState, navigation, setModalSwitch, storeSelected)
      }
      disabled={loadingPayment}
    >
      <Animated.View
        style={[
          sellingType == "delivery"
            ? {
                backgroundColor: themeColors.btnGreen,
              }
            : {
                backgroundColor: "red",
              },
          styles.circle,
          {
            transform: [{ translateX }],
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            marginLeft: "2.5%",
          },
        ]}
      />
      {sellingType == "delivery" ? (
        <IconDelivery
          name="delivery-dining"
          size={24}
          color="white"
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5,
          }}
        />
      ) : (
        <IconDelivery
          name="delivery-dining"
          size={24}
          color="black"
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5,
          }}
        />
      )}
      {sellingType == "delivery" ? (
        <IconPickup
          name="store"
          size={24}
          color="black"
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5,
          }}
        />
      ) : (
        <IconPickup
          name="store"
          size={24}
          color="white"
          style={{
            alignSelf: "center",
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: 5,
          }}
        />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    height: "100%",
    width: "100%",
    alignSelf: "center",
  },
  content: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  contentWrapper: {
    width: "65%",
    borderRadius: 40,
    backgroundColor: themeColors.primaryRedColor,
    padding: 6.5,
  },
  moneyWrapper: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
  wrapperWallet: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    flexDirection: "row",
  },
  walletIconWrapper: {
    marginLeft: 3,
    height: "100%",
    alignItems: "flex-end",
    justifyContent: "center",
  },
  total: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 33,
    width: "30%",
    borderRadius: 8,
  },
  animationWalletLoad: {
    alignSelf: "center",
    justifyContent: "center",
    height: "100%",
    width: "70%",
  },
  card: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: 36,
    alignSelf: "flex-end",
    backgroundColor: "white",
    justifyContent: "center",
    borderRadius: 80,
    marginRight: 15,
    paddingHorizontal: 12,
  },
  dtStyle: {
    justifyContent: "flex-start",
    alignSelf: "flex-start",
  },
  connect: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 33,
    width: "90%",
    backgroundColor: "white",
    borderRadius: 50,
  },
  totalText: {
    fontSize: 14,
    lineHeight: 16,
    marginLeft: 3,
  },
  WalletTotalText: {
    lineHeight: 24,
    alignSelf: "center",
  },
  contactus: {
    lineHeight: 21,
    alignSelf: "center",
  },
  circle: {
    width: 37.5,
    height: 35,
    borderRadius: 18,
  },
  wrapper: {
    width: "35%",
    justifyContent: "center",
  },
});
export default ToggleMode;
