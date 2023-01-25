import { NavigationContext } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Pressable,
  Modal,
} from "react-native";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";

import Facture from "../components/Facture";
import Footer from "../components/footer/Footer";
import PannierHeader from "../components/headers/PannierHeader";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

export const OrderAcceptedScreen = () => {
  const [modalhidden, setModalHidden] = useState(false);
  const { setSellingType, sellingType, userData, setUserData , selectedTab , setSelectedTab} =
  React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={{ flex: 1 , backgroundColor : "white" }}>

    <View style={styles.container}>
      <View style={styles.header}>
        <PannierHeader />
      </View>
      <View style={styles.OrderAcceptedWrapper}>
        <View
          style={styles.OrderAcceptedTitleWrapper}
        >
          <View
            style={styles.OrderAcceptedCircle}
          ></View>
          <AppText fontSize={22} fontWeight={700}>
            Order Accepted
          </AppText>
        </View>
        <View
          style={styles.OrderAcceptedAddress}
        >
          <AppText
           fontSize={16} fontWeight={700}
          >
            Delivery Address
          </AppText>
          <AppText
            fontSize={16} fontWeight={400}
          >
            Rue Yasser Arafet - 74221 Sahloul 4000{" "}
          </AppText>
        </View>

        <Pressable
          style={styles.OrderAcceptedButtonTrack}
          onPress={() => navigation.navigate('OrderTracking')}
        >
          <Text style={styles.TrackOrderText}>Track Order</Text>
          <View style={styles.TrackOrderImageWrapper}>
            <Image
              style={styles.TrackOrderImage}
              source={require("./../assets/tracking.png")}
            />
          </View>
        </Pressable>
      </View>
      <View style={styles.ImageQRcodeWrapper}>
        <Image
          style={styles.ImageQRcode}
          source={require("./../assets/QRcode.png")}
        />
      </View>
       <AppButton
       title="Voir Facture"
       style={styles.FactureButton}
       onPress={() => setModalHidden(true)}
       fontSize={20}
       fontWeigth={700}
       />
      <AppText
       fontSize={14}
       fontWeight={400}
       style={styles.CancelOrderText}
      >
        Annuler la commande
      </AppText>
    </View>
    <View style ={{height : "10%" , backgroundColor : "white"}}>
    <Footer setSelectedTab={setSelectedTab}/>
    </View>
    <View>
        <Modal
          visible={modalhidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            onPress={() => setModalHidden(true)}
          >
             <Facture
              setModalHidden={setModalHidden}
              modalhidden={modalhidden}
             
            />
           
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  OrderAcceptedWrapper : { height: "40%", width: "100%" },
  OrderAcceptedTitleWrapper : {
    display: "flex",
    flexDirection: "row",
    marginLeft: "7%",
    marginTop: 10,
  },
  OrderAcceptedCircle : {
    height: 24,
    width: 24,
    backgroundColor: themeColors.OrderGreenCircle,
    borderRadius: 12,
    margin: 5,
  },
  OrderAcceptedText : { fontSize: 22, fontWeight: "700" },
  OrderAcceptedAddress : {
    height: "30%",
    width: "100%",
    justifyContent: "center",
    paddingLeft: 30,
  },
  OrderAcceptedAddressContent : { fontSize: 16, fontWeight: "700", width: 142, height: 24 },
  OrderAcceptedAddressDesc : { fontSize: 16, fontWeight: "400", width: 333, height: 24 },
  OrderAcceptedButtonTrack : {
    height: "30%",
    width: "90%",
    backgroundColor: "#F6FFF7",
    alignSelf: "center",
    marginTop: 40,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
    justifyContent: "space-between",
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 40,
  },
  TrackOrderText : { fontSize: 20, fontWeight: "700" },
  TrackOrderImageWrapper : { height: 60, width: 60 },
  TrackOrderImage : { height: "100%", width: "100%", resizeMode: "contain" },
  ImageQRcodeWrapper : { height: "30%", width: "100%" },
  ImageQRcode : { height: "100%", width: "100%", resizeMode: "contain" },
  FactureButton : {
    height: 48,
    width: "90%",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: themeColors.TextColor,
    marginTop: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  FactureText : { fontWeight: "700", fontSize: 20 },
  CancelOrderText : {
    fontSize: 14,
    fontWeight: "500",
    color: themeColors.cancelOrderText,
    alignSelf: "center",
  }
});
