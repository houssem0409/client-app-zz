import { NavigationContext } from "@react-navigation/native";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import AppText from "../components/Buttons/AppText";
import { themeColors } from "../utils/Theme/Colors";

export const ValidPayementScreen = ({ route }) => {
  const navigation: any = React.useContext(NavigationContext);

  const mode = route?.params;

  useEffect(() => {
    const timer: ReturnType<typeof setTimeout> = setTimeout(() => {
      navigation.navigate("Commandes" , {screen : "AcceptedScreen"});
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View
      testID="ValidPayement-container-test-id"
      style={{
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Icon name="checkcircle" size={68} color={themeColors.validPayement} />
      {mode ? (
        <AppText fontSize={18} fontWeight={600}>
          Order Placed successfuly
        </AppText>
      ) : (
        <AppText fontSize={18} fontWeight={600}>
          Payement effectué avec succès
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },
});
