import { Pressable, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";

import Icon from "react-native-vector-icons/AntDesign";
import IconBack from "react-native-vector-icons/Ionicons";
import CloseIcon from "react-native-vector-icons/AntDesign";

import React from "react";
import { NavigationContext } from "@react-navigation/native";
import { useSelector } from "react-redux";
import AppText from "./Buttons/AppText";
import { totalPriceInHeader } from "../utils";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";

interface props {
  sellingType: string;
  state: string;
  setModalFavoriteHidden: (args: boolean) => void;
  screenName: string;
}

const SizeToppingBar = ({
  sellingType,
  state,
  setModalFavoriteHidden,
  screenName,
}: props) => {
  const navigation: any = React.useContext(NavigationContext);

  const goBackNav = () => {
    if (screenName == "PizzaOrder") {
      navigation.navigate("RootPizzaCycle", { screen: "PizzaTopping" });
    } else if (screenName == "PizzaTopping") {
      navigation.navigate("RootPizzaCycle", { screen: "PizzaSize" });
    } else if (screenName == "PizzaSize") {
      navigation.navigate("RootPizzaCycle", { screen: "Home" });
    } else {
      null;
    }
  };

  const price = useSelector(
    (state: Storage) => state?.entities?.basketSlice?.product
  );

  return (
    <View testID="container-test-id" style={styles.sizetoppingview}>
      <View style={styles.specifiedView}>
        <View style={styles.priceContainer}>
          <View style={styles.priceInnerContainer}>
            <AppText style={styles.priceText}>
              Prix: {totalPriceInHeader(price).split(".")[0]}
              <AppText style={styles.priceDecimalText}>
                ,{totalPriceInHeader(price).split(".")[1].substring(0, 3)}{" "}
              </AppText>
            </AppText>
          </View>
          <AppText style={styles.currencyText}>DT</AppText>
        </View>

        <View style={styles.buttonsContainer}>
          <View style={styles.goBackButtonContainer}>
            <Pressable onPress={goBackNav} style={styles.goBackButton}>
              {state == "topping" || state == "order" ? (
                <IconBack
                  name="chevron-back"
                  size={20}
                  style={styles.goBackIcon}
                />
              ) : (
                <CloseIcon name="close" size={20} style={styles.goBackIcon} />
              )}
            </Pressable>
          </View>
          <View style={styles.toppingButtonsContainer}>
            <Pressable
              style={[
                styles.toppingButton,
                state == "size" && styles.selectedButton,
              ]}
              onPress={() => {
                state != "size"
                  ? navigation.navigate("RootPizzaCycle", {
                      screen: "PizzaSize",
                    })
                  : null;
              }}
            >
              <AppText
                style={[
                  styles.buttonText,
                  state == "size" && styles.selectedButtonText,
                ]}
              >
                Taille : <AppText>{price[0]?.size.substring(0, 1)}</AppText>
              </AppText>
              {state != "size" && (
                <Icon name="check" size={16} style={styles.checkIcon} />
              )}
            </Pressable>
            <Pressable
              style={[
                styles.toppingButton,
                state == "topping" && styles.selectedButton,
              ]}
              onPress={() => {
                state == "order" || state == "size"
                  ? navigation.navigate("RootPizzaCycle", {
                      screen: "PizzaTopping",
                    })
                  : null;
              }}
            >
              <AppText
                style={[
                  styles.buttonText,
                  state == "topping" && styles.selectedButtonText,
                ]}
              >
                Topping
              </AppText>
              {state == "order" && (
                <Icon name="check" size={16} style={styles.checkIcon} />
              )}
            </Pressable>
          </View>
          <View style={styles.closeButtonContainer}>
            <Pressable
              testID="btn-close-modal-test-id"
              style={[
                sellingType == "delivery"
                  ? styles.deliveryButton
                  : styles.pickupButton,
                styles.iconWrapper,
              ]}
              onPress={() => setModalFavoriteHidden(true)}
            >
              <Icon name="star" size={22} color="white" />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sizetoppingview: {
    flexDirection: "row",
    width: "100%",
    paddingBottom: 5,
  },
  specifiedView: {
    width: "100%",
    paddingHorizontal: "2%",
    backgroundColor: "white",
    height: "100%",
  },
  priceContainer: {
    width: "100%",
    paddingTop: 5,
    justifyContent: "center",
    flexDirection: "row",
  },
  priceInnerContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  priceText: {
    fontSize: 16,
    fontWeight: "600",
  },
  priceDecimalText: {
    fontSize: 12,
    fontWeight: "500",
  },
  currencyText: {
    fontSize: 10,
    fontWeight: "600",
    alignSelf: "flex-start",
  },
  buttonsContainer: {
    flexDirection: "row",
    paddingBottom: 5,
  },
  goBackButtonContainer: {
    flex: 1,
  },
  goBackButton: {
    height: WINDOW_HEIGHT * 0.06,
    width: WINDOW_HEIGHT * 0.06,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 500,
    alignSelf: "flex-start",
    justifyContent: "center",
    marginLeft: 5,
  },
  goBackIcon: {
    alignSelf: "center",
  },
  toppingButtonsContainer: {
    flex: 2,
    backgroundColor: "white",
    justifyContent: "center",
    flexDirection: "row",
  },
  toppingButton: {
    height: WINDOW_HEIGHT * 0.047,
    backgroundColor: "white",
    borderRadius: 20,
    justifyContent: "space-evenly",
    alignItems: "center",
    flexDirection: "row",
    padding: 5,
    paddingHorizontal: 10,
  },
  selectedButton: {
    borderWidth: 1,
    borderColor: themeColors.btnGreen,
    paddingHorizontal: 5,
  },
  buttonText: {
    fontWeight: "300",
    fontSize: 14,
  },
  selectedButtonText: {
    fontWeight: "500",
  },
  checkIcon: {
    alignSelf: "center",
    justifyContent: "center",
    marginLeft: 5,
  },
  closeButtonContainer: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
  },
  deliveryButton: {
    backgroundColor: themeColors.yellowGold,
  },
  pickupButton: {
    backgroundColor: themeColors.yellowGold,
  },
  iconWrapper: {
    height: WINDOW_HEIGHT * 0.06,
    width: WINDOW_HEIGHT * 0.06,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 500,
    alignSelf: "flex-end",
    marginRight: 7,
    marginBottom: 5,
  },
});

export default SizeToppingBar;
