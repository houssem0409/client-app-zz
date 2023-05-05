import { Image, Pressable, View, StyleSheet } from "react-native";
import AppText from "../Buttons/AppText";

import Icon from "react-native-vector-icons/Entypo";
import IconPhone from "react-native-vector-icons/FontAwesome";
import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector } from "react-redux";
import IconWallet from "react-native-vector-icons/Entypo";

const TrackHeader = ({ title, fromWhere }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);
  function convertToShortNumber(num: number): string {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000).toFixed(1) + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000).toFixed(1) + "b";
    } else {
      return num.toString();
    }
  }
  const backPress = () => {
    if (fromWhere == "Panier") {
      navigation.navigate("RootPizzaCycle", { screen: "Home" });
    } else{
        navigation.goBack()
    }

    // title == "Commande placée" &&
    //         navigation.navigate("Commandes", {
    //           screen: "CommandeScreen",
    //         });

    //       title == "Suivi de commande" && navigation.goBack();
    //       title == "Panier" &&
    //         navigation.navigate("RootPizzaCycle", {
    //           screen: "Home",
    //         });
    //       title == "Commandes" && navigation.navigate("Settings");
    //     }}
  };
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
          flex: 0.5,
        }}
        onPress={() => backPress()}
      >
        <Icon name="chevron-left" size={24} />
      </Pressable>
      <View
        style={{
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          flex: 2,
        }}
      >
        <AppText fontSize={18} style={{ lineHeight: 27, textAlign: "center" }}>
          {title}
        </AppText>
      </View>
      <View style={{ flex: 0.5 }}></View>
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
});
export default TrackHeader;
