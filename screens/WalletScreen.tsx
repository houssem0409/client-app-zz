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
} from "react-native";
import ConfirmCode from "../components/ConfirmCode";
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/AntDesign";
import { Dimensions } from "react-native";
import { Camera } from "expo-camera";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export const WalletScreen = ({ navigation }: any) => {
  const [startCamera,setStartCamera] = React.useState(false)
  let camera: Camera

  
  const __startCamera = async () => {
        const {status} = await Camera.requestCameraPermissionsAsync()
    if (status === 'granted') {
      // start the camera
      setStartCamera(true)
    } else {
      Alert.alert('Access denied')
    }
  }

  return (
    <>
    {startCamera ? (
         <Camera
         style={{flex: 1,width:"100%"}}
        
         ></Camera>
    ):(

    <View style={styles.container}>
      <View style={styles.walletWrapper}>
        <Pressable
          style={{
         
            justifyContent: "flex-end",
            width : "20%",
            height : 65,
            marginLeft : 5
          }}
          onPress={() => navigation.navigate("tabnav")}
        >
          <Icon name="left" size={20} color="black" />
        </Pressable>
        <View  style={{
         
         marginLeft : "20%",
         width : "80%",
         alignSelf : "flex-end"

       }}>
          <Text style={{ fontSize: 22, fontWeight: "700" }}>Wallet</Text>
        </View>
      </View>
      <View
        style={styles.soldeViewWrapper}
      >
        <View
          style={styles.viewSolde}
        >
          <Text style={styles.soldeText}>Solde </Text>
          <Text style={styles.soldeNumberText}>
            741.00$
          </Text>
          <Text style={styles.messageText}>
            Vous pouvez recharger ou transférer vos crédits ici
          </Text>
          <View>
            <Image
              style={styles.Logo}
              source={require("./../assets/portemoney.png")}
            />
          </View>
        </View>
        <View
          style={styles.buttonsView}
        >
          <Pressable
            style={styles.buttonRecharger}
            onPress={() => navigation.navigate('Recharge')}

          >
            <Text style={styles.btnRechergerTransferer} >Recharger</Text>
          </Pressable>
          <Pressable
            style={styles.buttonTransferer}
            onPress={() => navigation.navigate('Transfer')}

          >
            <Text style={styles.btnRechergerTransferer}>Transferer</Text>
          </Pressable>
        </View>
      </View>
    </View>
    )}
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
  soldeViewWrapper : {
    height: "90%",
    width: "100%",
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  viewSolde : {
    height: windowHeight * 0.4,
    width: windowHeight * 0.5,
    alignItems: "center",
  },
  soldeText : { fontSize: 18, fontWeight: "400" },
  soldeNumberText : { fontSize: 70, fontWeight: "700", lineHeight: 85 },
  messageText : { fontSize: 14, fontWeight: "400" },
  buttonsView : {
    height: windowHeight * 0.2,
    width: windowHeight * 0.5,
    marginTop: 100,
    justifyContent: "space-around",
    
  },
  buttonRecharger : {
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
  buttonTransferer : {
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
  btnRechergerTransferer : { fontSize: 20, fontWeight: "700" },
  walletWrapper : { display: "flex", flexDirection: "row" , height : "10%" , width : "100%"  }


});
