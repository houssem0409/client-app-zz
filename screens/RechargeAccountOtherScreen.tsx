import React from "react";
import { StyleSheet, View, Image, Pressable } from "react-native";

import Icon from "react-native-vector-icons/AntDesign";
import IconNext from "react-native-vector-icons/MaterialIcons";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";

export const RechargeAccountOtherScreen = ({ navigation }: any) => {
  const [startCamera, setStartCamera] = React.useState(false);

  return (
    <>
      <View style={styles.container}>
        <View style={styles.walletWrapper}>
          <Pressable
            style={{
              justifyContent: "flex-end",
              width: "20%",
              height: 65,
              marginLeft: 5,
            }}
            onPress={() => navigation.navigate("Recharge")}
          >
            <Icon name="left" size={20} color="black" />
          </Pressable>
          <View
            style={{
              marginLeft: "5%",
              width: "80%",
              alignSelf: "flex-end",
            }}
          >
            <AppText fontSize={22} fontWeight={700}>
              Recharge du compte
            </AppText>
          </View>
        </View>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: "15%",
          }}
        >
          <AppText fontSize={20} fontWeight={700} style={{ lineHeight: 24 }}>
            Sélectionnez la méthode pour{" "}
          </AppText>
          <AppText fontSize={20} fontWeight={700} style={{ lineHeight: 24 }}>
            recharger le compte
          </AppText>
        </View>
        <View>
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
          <Pressable style={styles.creditCardBtn}>
            <AppText
              fontSize={16}
              fontWeight={400}
              style={styles.creditCardText}
            >
              Autres
            </AppText>
            <IconNext name="navigate-next" size={22} />
          </Pressable>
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
