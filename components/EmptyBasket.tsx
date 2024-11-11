import { View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import LottieView from "lottie-react-native";
import AppButton from "./Buttons/AppButton";
import { useContext } from "react";
import { AppContext } from "../utils/Theme/ThemeContext";
import { useSelector } from "react-redux";

const EmptyBasket = ({ navigation }: any) => {
  const { sellingType } = useContext(AppContext);
  const storeSelected = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store?.publicKey
  );
  return (
    <View style={styles.container}>
      <View style={{ flex: 0.5 }}>
        <AppText style={{ alignSelf: "center" }} fontWeight={500} fontSize={14}>
          Votre panier est vide{" "}
        </AppText>
      </View>
      <View style={styles.animationWrapper}>
        {/* Valider */}

        <LottieView
          source={require("./../assets/lottie-animations/Animation-boo.json")}
          autoPlay
          loop
          style={{ alignSelf: "center" , height : "50%" , width : "50%"}}
        />
      </View>
      <View style={{ flex: 1 }}>
        <AppButton
          testID="submit-button-test-id"
          onPress={() =>
            sellingType == "delivery" || Boolean(storeSelected)
              ? navigation.navigate("RootPizzaCycle", {
                  screen: "Home",
                })
              : navigation.navigate("RootPizzaCycle", {
                  screen: "PizzaStore",
                })
          }
          title={"Commander"}
          color={themeColors.primaryColor}
          textColor={themeColors.TextColor}
          fontSize={16}
          fontWeigth="600"
          style={styles.commandercontainer}
          width="49%"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
  },
  commandercontainer: {
    height: 50,
    width: "90%",
    borderRadius: 9,
    padding: 5,
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: themeColors.yellowGold,
  },
  animationWrapper: {
    flex: 2,
    width: "100%",
    justifyContent: "center",
    alignSelf: "center",
    alignItems: "center",
  },
});
export default EmptyBasket;
