import { View, StyleSheet } from "react-native";

import AppText from "../Buttons/AppText";
import React from "react";
import { themeColors } from "../../utils/Theme/Colors";
import IconAnt from "react-native-vector-icons/AntDesign";
import AppButton from "../Buttons/AppButton";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import { NavigationContext } from "@react-navigation/native";
import { NavigationList } from "../../utils/interfaces/OrdersStatus";
import { getVerifNetwork } from "../../services/VerifNetwork.service";

interface props {
  setShowModal: (args: boolean) => void;
  title: string;
  message: string;
}
const ModalNotificationHors = ({ setShowModal, title, message }: props) => {
  const { setNetworkError, screenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const navigation: any = React.useContext(NavigationContext);

  const closeModal = () => {
    console.log("click ");

    getVerifNetwork()
      .then((response) => {
        if (!response.success && response.status == 500) {
          return;
        } else {
          // console.log("click ");

          setShowModal(false);
          setNetworkError(false);
          navigation.navigate("RootPizzaCycle", { screen: "Home" });

          // switch (screenRedirection) {
          //   case NavigationList.AUTORISATION:
          //     navigation.navigate("Autorisation");
          //   case NavigationList.HOME:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PIZZA_SIZE:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PIZZA_TOPPING:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PIZZA_ORDER:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PANIER_HOME:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PROFILE:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PROFILE_FORM_EDIT:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PROFILE_FORM_EDIT:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PROFILE_FORM_EDIT:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });

          //   case NavigationList.PROFILE_FORM_EDIT:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });
          //   case NavigationList.COMMANDES:
          //     navigation.navigate("Commandes");

          //   default:
          //     navigation.navigate("RootPizzaCycle", { screen: "Home" });
          // }
        }
      })
      .catch((error) => {
        console.log("error modalHors", error);
      })
      .finally(() => {
        navigation.navigate("RootPizzaCycle", { screen: "Home" });
      });
  };
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View
        style={{
          height: "70%",
          width: "90%",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "50%",
          alignSelf: "center",
          marginBottom: "20%",
        }}
      >
        <View
          style={{
            height: 182,
            width: 376,
            backgroundColor: "white",
            marginBottom: "90%",
            borderRadius: 16,
            justifyContent: "space-evenly",
          }}
        >
          <View style={{ flex: 1 }}>
            <AppText
              color="red"
              fontSize={16}
              style={{
                alignSelf: "center",
                marginTop: 20,
              }}
            >
              <IconAnt name="warning" size={16} style={{ marginRight: 5 }} />
              {"  "}
              {title}!!
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              width: "90%",
              alignSelf: "center",
              marginTop: 10,
            }}
          >
            <AppText
              color="black"
              fontWeight={400}
              fontSize={14}
              style={{
                alignSelf: "center",
                justifyContent: "center",

                textAlign: "center",
              }}
            >
              {message}
            </AppText>
          </View>
          <View
            style={{
              flex: 1,
              justifyContent: "flex-start",
              marginTop: 10,
              marginBottom: 5,
            }}
          >
            <AppButton
              onPress={() => closeModal()}
              title="Réessayer"
              style={styles.btnSavePressable}
              fontSize={16}
              fontWeigth={700}
              textColor={themeColors.TextColor}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "70%",
    backgroundColor: "#E1F2EE",
    height: 20,
    position: "absolute",
    zIndex: 2,
    justifyContent: "space-evenly",
    alignItems: "center",
    marginTop: "32%",
    alignSelf: "center",
    borderRadius: 20,
    paddingLeft: 5,
    flexDirection: "row",
  },
  text: {
    color: "black",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.yellowGold,
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.yellowGold,
    borderStyle: "solid",
    alignItems: "center",
    borderWidth: 2,
    width: "85%",
    height: "80%",
  },
});

export default ModalNotificationHors;
