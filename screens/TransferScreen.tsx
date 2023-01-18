import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Alert,
  FlatList,
} from "react-native";
const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "QR name",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "QR name",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "QR name",
  },
  {
    id: "58694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "54440108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "547740108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "54758550108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "54711110108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "547585574740108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
  {
    id: "54711117470108694a0f-3da1-471f-bd96-554545457",
    title: "QR name",
  },
];
import Icon from "react-native-vector-icons/AntDesign";
import { Dimensions } from "react-native";
import { Camera } from "expo-camera";
import IconShare from "react-native-vector-icons/Fontisto";
import IconScaner from "react-native-vector-icons/MaterialCommunityIcons";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AppButton from "../components/Buttons/AppButton";
import AppTextInput from "../components/Buttons/AppTextInput";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export const TransferScreen = ({ navigation }: any) => {
  const [startCamera, setStartCamera] = React.useState(false);
  let camera: Camera;
  const [amount, setAmount] = useState();
  const renderItem = ({ item }: any) => {
    return <Item item={item} />;
  };
  const Item = ({ item }: any) => {
    return <AppButton title={item.title} style={styles.QrNameBtn} />;
  };
  const __startCamera = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    if (status === "granted") {
      // start the camera
      setStartCamera(true);
    } else {
      Alert.alert("Access denied");
    }
  };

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
            onPress={() => navigation.navigate("WalletHome")}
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
              {" "}
              Envoyer de l'argent
            </AppText>
          </View>
        </View>
        <View
          style={{
            height: "15%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AppTextInput
            textAlignVertical="center"
            inputStyle={{
              fontSize: 42,
              fontWeight: "700",
              lineHeight: 50,
              width: 150,
              height: 70,
              textAlign : "center"
            }}
            placeholder="0.00$"
            value={amount}
            onChangeText={(text: any) => setAmount(text)}
          />
        </View>
        <View
          style={{
            height: "15%",
            width: "100%",
            justifyContent: "center",
            marginLeft: 15,
          }}
        >
          <AppText fontSize={16} fontWeight={400}>
            Code du récepteur
          </AppText>
          <View style={styles.textInputView}>
            <TextInput placeholder="QR code text" />
            <Pressable
              style={{
                height: "100%",
                justifyContent: "center",
                alignItems: "center",
                width: "10%",
              }}
            >
              <IconScaner name="line-scan" size={22} color="#100D10" />
            </Pressable>
          </View>
        </View>
        <View style={styles.recentScanView}>
          <AppText
            fontSize={16}
            fontWeight={400}
            style={{ marginLeft: 10, lineHeight: 19 }}
          >
            Recent scanned
          </AppText>
          <FlatList
            data={DATA}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ flex: 1 }}
          />
        </View>
        <Pressable
          style={styles.buttonTransferer}
          onPress={() => navigation.navigate("WalletHome")}
        >
          <Text style={styles.btnRechergerTransferer}>Transferer</Text>
        </Pressable>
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
  textInputView: {
    height: 55,
    width: "90%",
    borderRadius: 6,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#707070",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingLeft: 10,
  },
  recentScanView: {
    height: "42%",
    width: "95%",
    alignSelf: "center",
    marginTop: 15,
    marginBottom: "5%",
    paddingLeft: 5,
  },
  QrNameBtn: {
    height: 45,
    width: "47%",
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 6,
    margin: 4,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
});
