import { Image, Pressable, View } from "react-native";
import AppText from "../Buttons/AppText";

import Icon from "react-native-vector-icons/AntDesign";
import IconPhone from "react-native-vector-icons/FontAwesome";
import React from "react";
import { NavigationContext } from "@react-navigation/native";

const PanierHeader = ({ title }: any) => {
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        paddingHorizontal: 5,
        borderBottomColor: "#F3F3F3",
        borderBottomWidth: 0.2,
      }}
    >
      <Pressable
        testID="Profile-screen-btn-goBack-test-id"
        style={{
          height: "100%",
          width: "100%",
          justifyContent: "center",
          flex: 0.75,
        }}
        onPress={() => {
          title == "Commande placée" &&
            navigation.navigate("RootTabPanierCycleHome", {
              screen: "PanierHome",
            });

          title == "Suivi de commande"  && navigation.goBack();
          title == "Panier" &&
            navigation.navigate("RootPizzaCycle", {
              screen: "Home",
            });
            title == "Commandes" && navigation.goBack();
        }}
      >
        <Icon name="left" size={24} color="black" />
      </Pressable>
      <View
        style={{
          height: "100%",
          width: "100%",
          justifyContent: "center",
          flex: 1.5,
        }}
      >
        <AppText fontSize={18} style={{ lineHeight: 27, textAlign: "center" }}>
          {title}
        </AppText>
      </View>
      {title == "Panier" ? (
        <Pressable
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "space-around",
            flex: 0.75,
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={() => navigation.navigate("RootWallet")}
        >
          <View
            style={{
              height: "70%",
              width: "70%",
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <View
              style={{ height: "100%", width: "70%", justifyContent: "center" }}
            >
              <AppText
                style={{ alignSelf: "center", justifyContent: "center" }}
              >
                4,700
              </AppText>
            </View>
            <View style={{ height: "100%", width: "30%" }}>
              <AppText
                style={{ alignSelf: "center", justifyContent: "center" }}
              >
                DT
              </AppText>
            </View>
          </View>

          <View
            style={{
              width: "20%",
              height: "50%",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              marginRight: 5,
            }}
          >
            <Image
              style={{
                height: "100%",
                width: "100%",
                resizeMode: "contain",
              }}
              source={require("./../../assets/noun-wallet-icon.png")}
            />
          </View>
        </Pressable>
      ) : (
        <Pressable
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "space-around",
            flex: 0.75,
            flexDirection: "row",
            alignItems: "center",
          }}
        ></Pressable>
      )}
    </View>
  );
};

export default PanierHeader;
