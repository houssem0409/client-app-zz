import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
  Button,
  Image,
  Pressable,
  Alert,
  Share,
} from "react-native";
import ConfirmCode from "../components/ConfirmCode";

import Icon from "react-native-vector-icons/AntDesign";
import { Dimensions } from "react-native";
import { Camera } from "expo-camera";
import IconNext from "react-native-vector-icons/MaterialIcons";
import { themeColors } from "../utils/Theme/Colors";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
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
            <Text style={{ fontSize: 22, fontWeight: "700" }}>
              Recharge du compte
            </Text>
          </View>
        </View>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: "15%",
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "700", lineHeight: 24 }}>
            Sélectionnez la méthode pour{" "}
          </Text>
          <Text style={{ fontSize: 20, fontWeight: "700", lineHeight: 24 }}>
            recharger le compte
          </Text>
        </View>
        <View>
          <Pressable style={styles.creditCardBtn}>
            <Text style={styles.creditCardText}>Credit card</Text>
            <View style={{height : "40%" , width : "20%"  , justifyContent : "flex-end" , alignItems : "flex-end"}}>
              <Image
                style={{ height: "100%", width: "100%", resizeMode: "contain" , alignSelf : "flex-end" }}
                source={require("./../assets/visa.png")}
              />
            </View>
          </Pressable>
          <Pressable style={styles.creditCardBtn}>
            <Text style={styles.creditCardText} >Autres</Text>
            <IconNext name="navigate-next" size={22}/>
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
  soldeNumberText: { fontSize: 70, fontWeight: "700", lineHeight: 85 },
  messageText: { fontSize: 18, fontWeight: "400" },
  buttonsView: {
    height: windowHeight * 0.2,
    width: windowHeight * 0.5,
    marginTop: 100,
    justifyContent: "space-around",
  },
  buttonRecharger: {
    height: 52,
    width: "100%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#2D2D2D",
  },
  buttonTransferer: {
    height: 52,
    width: "100%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#2D2D2D",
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
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 19,
    color : "#100D10"
  },
});
