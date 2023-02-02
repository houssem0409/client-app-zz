import React from "react";
import { StyleSheet, Text, View, Image, Pressable, Share } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/AntDesign";
import { Dimensions } from "react-native";
import IconShare from "react-native-vector-icons/Fontisto";
import AppText from "../components/Buttons/AppText";
const windowHeight = Dimensions.get("window").height;
export const RechargeScreen = ({ navigation }: any) => {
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
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <>
      <View testID="Recharge-screen-container-test-id" style={styles.container}>
        <View style={styles.walletWrapper}>
          <Pressable
           testID="Recharge-screen-goBack-btn-test-id"
            style={{
              justifyContent: "flex-end",
              width: "20%",
              height: 65,
              marginLeft: 5,
            }}
            onPress={() => navigation.navigate("WalletHome")}
          >
            <Icon name="left" size={20} color="black" />
          </Pressable>
          <View
          testID="Recharge-screen-title-test-id"
            style={{
              marginLeft: "5%",
              width: "80%",
              alignSelf: "flex-end",
            }}
          >
            <Text style={{ fontSize: 22, fontWeight: "700" }}>
              Recevoir des fonds
            </Text>
          </View>
        </View>
        <View testID="Recharge-screen-solde-wrapper-test-id" style={styles.soldeViewWrapper}>
          <View style={styles.viewSolde}>
            <Text style={styles.soldeText}>
              Laissez le caissier scanner votre code QR après{" "}
            </Text>
            <Text style={styles.soldeText}> avoir payé au magasin.</Text>
            <Text style={{ fontSize: 12, fontWeight: "400", lineHeight: 17 }}>
              (pour le prototype merci d'appuyer sur le code qr)
            </Text>
            <View
              style={{ height: 220, width: 200, justifyContent: "flex-end" }}
            >
              <Image
                style={styles.Logo}
                source={require("./../assets/QRcode.png")}
              />
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                marginTop: 20,
                justifyContent: "space-evenly",
                width: "40%",
              }}
            >
              <Text style={styles.messageText}>Partager</Text>
              <Pressable onPress={() => onShare()}>
                <IconShare name="share-a" size={18} color="black" />
              </Pressable>
            </View>
          </View>

          <View style={styles.buttonsView}>
            <Pressable style={styles.creditCardBtn}>
              <AppText
                fontSize={16}
                fontWeight={400}
                style={styles.creditCardText}
              >
                Credit card
              </AppText>
              <View
                style={{
                  height: "40%",
                  width: "20%",
                  justifyContent: "flex-end",
                  alignItems: "flex-end",
                }}
              >
                <Image
                  style={{
                    height: "100%",
                    width: "100%",
                    resizeMode: "contain",
                    alignSelf: "flex-end",
                  }}
                  source={require("./../assets/visa.png")}
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },

  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: 180,
    width: 180,
    resizeMode: "contain",
  },
  soldeViewWrapper: {
    height: "90%",
    width: "100%",
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  viewSolde: {
    height: windowHeight * 0.4,
    width: windowHeight * 0.5,
    alignItems: "center",
  },
  soldeText: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 16.8,
    color: "#100D10",
  },
  messageText: { fontSize: 18, fontWeight: "400" },
  buttonsView: {
    height: windowHeight * 0.2,
    width: windowHeight * 0.5,
    marginTop: 100,
    justifyContent: "space-around",
  },
  buttonTransferer: {
    height: 52,
    width: "90%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#2D2D2D",
    alignSelf: "center",
  },
  btnRechergerTransferer: { fontSize: 20, fontWeight: "700" },
  walletWrapper: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "100%",
  },
  creditCardBtn: {
    height: 55,
    width: "90%",
    backgroundColor: themeColors.secondaryColor,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
    margin: 5,
    display: "flex",
    flexDirection: "row",
    padding: 5,
    alignItems: "center",
  },
  creditCardText: {
    lineHeight: 19,
    color: "#100D10",
  },
});
