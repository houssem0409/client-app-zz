import { Pressable, View, StyleSheet } from "react-native";
import AppText from "../Buttons/AppText";

import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector } from "react-redux";
import IconWallet from "react-native-vector-icons/Entypo";
import { convertToShortNumber } from "../../utils";

const PanierHeader = ({ title }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const stateStatus = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );

  return (
    <View style={styles.highContainer}>
      <View style={styles.header}>
        <AppText fontSize={18} style={{ lineHeight: 27, textAlign: "center" }}>
          {title}
        </AppText>
      </View>
      {title == "Panier" && stateStatus.toUpperCase() != "" ? (
        <Pressable
          style={styles.pressableWallet}
          onPress={() => navigation.navigate("RootWallet")}
        >
          <View style={styles.content}>
            <AppText
              fontSize={16}
              fontWeight={400}
              style={styles.WalletTotalText}
            >
              {sold == 0 ? (
                <AppText fontSize={16} fontWeight={600}>
                  0,
                  <AppText fontSize={12} fontWeight={500}>
                    000
                  </AppText>
                </AppText>
              ) : (
                <AppText fontSize={16} fontWeight={600}>
                  {convertToShortNumber(sold)?.split(".")?.[0]}
                  <AppText fontSize={12} fontWeight={500}>
                    ,{convertToShortNumber(sold)?.split(".")?.[1]?.substring(0, 3)}{" "}
                  </AppText>
                </AppText>
              )}
            </AppText>
            <AppText
              fontSize={8}
              style={{
                justifyContent: "flex-start",
                alignSelf: "flex-start",
              }}
            >
              DT
            </AppText>
          </View>

          <View style={styles.iconWalletContainer}>
            <IconWallet name="wallet" size={24} />
          </View>
        </Pressable>
      ) : (
        <Pressable style={styles.emptyPressable}></Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
    width: "100%",
    padding: 5,
    marginTop: 10,
    alignSelf: "center",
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
  card: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: 36,
    alignSelf: "flex-end",
    backgroundColor: "white",
    justifyContent: "center",
    borderRadius: 80,
    marginRight: 10,
    paddingHorizontal: 12,
  },
  connect: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    height: 33,
    width: "30%",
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
  highContainer: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    borderBottomColor: "#F3F3F3",
    borderBottomWidth: 0.2,
  },
  header: {
    height: "100%",
    justifyContent: "center",
  },
  pressableWallet: {
    height: "100%",
    justifyContent: "flex-end",
    flexDirection: "row",
    alignItems: "center",
  },
  content: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    flexDirection: "row",
  },
  iconWalletContainer: {
    width: "25%",
    height: "50%",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 5,
  },
  emptyPressable: {
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
    flexDirection: "row",
    alignItems: "center",
  },
});
export default PanierHeader;
