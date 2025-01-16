import React, { useState } from "react";
import { View, StyleSheet, Text, Image, Pressable } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import * as Location from "expo-location";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import Icon from "react-native-vector-icons/Entypo";
import { getLocation } from "../utils";
import LottieView from "lottie-react-native";

function AutorisationScreen(): React.ReactElement {
  const navigation: any = React.useContext(NavigationContext);
  const store = useStore() as Store;
  const [loading, setLoading] = useState(false);

  const CompletedStatus = useSelector(
    (state: Storage) => state?.entities?.completedProfileSlice?.completed
  );

  const doGetLoc = () => {
    setLoading(true);
    getLocation()
      .then((res) => {
        try {
          store.dispatch({
            type: "locationSlice/setLocation",
            payload: {
              latitude: res.coords.latitude,
              longtitude: res.coords.longitude,
            },
          });
          setLoading(false);
        } catch (error) {
          setLoading(false);

          console.log("error redux store", error);
          throw error;
        } finally {
          passerClick();
        }
      })
      .catch((error) => {
        console.log("error", error);
      });
  };
  const passerClick = () => {
    if (CompletedStatus) {
      navigation.navigate("RootPizzaCycle", { screen: "Home" });
    } else {
      navigation.navigate("Register");
    }
  };

  return (
    <View style={styles.content}>
      <View testID="container-test-id" style={styles.container}>
        <View style={styles.header}>
          <View style={styles.underHeader}>
            <View style={styles.btnBackContent}>
              <Pressable onPress={() => navigation.goBack()}>
                <Icon name="chevron-left" size={24} />
              </Pressable>
            </View>
            <View style={styles.btnPassContent}>
              <Pressable style={styles.btnPass} onPress={() => passerClick()}>
                <Text style={{ alignSelf: "center" }}>Passer</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <View testID="body-test-id" style={styles.logoContainer}>
          <View style={styles.ViewLogo}></View>
        </View>

        <View testID="body-test-id" style={styles.boddy}>
          <View>
            <Image
              style={styles.localisation}
              source={require("./../assets/localisation.png")}
            />
          </View>
          <View style={[styles.autorisationview]}>
            <AppText
              fontSize={18}
              fontWeight={600}
              style={styles.autorisationTextStyle}
            >
              Autoriser Pizzaie à accéder à votre position ?
            </AppText>
          </View>
          <View style={[styles.autorisationview]}>
            {loading ? (
              <LottieView
                source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  height: 40,
                  width: 40,
                  marginHorizontal: 3,
                }}
              />
            ) : (
              <AppButton
                testID="autorisation-btn-test-id"
                title={"Autoriser"}
                color={themeColors.btnGreen}
                textColor={themeColors.whiteColor}
                fontSize={16}
                fontWeigth={600}
                style={styles.button}
                width="49%"
                onPress={() => doGetLoc()}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: "white",
  },

  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#fff",
  },
  header: {
    height: "10%",
    display: "flex",
    flexDirection: "row",
    paddingHorizontal: 10,
  },
  underHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btnBackContent: {
    height: "100%",
    width: "50%",
    justifyContent: "center",
  },
  btnPassContent: {
    height: "100%",
    width: "50%",
    justifyContent: "center",
  },
  btnPass: {
    height: 80,
    width: "30%",
    alignSelf: "flex-end",
    justifyContent: "center",
  },
  logoContainer: {
    height: "15%",
    width: "100%",
  },
  autorisationTextStyle: {
    height: "15%",
    width: "100%",
    textAlign: "center",
  },
  ViewLogo: {
    justifyContent: "flex-end",
    alignSelf: "center",
    height: "100%",
    width: "100%",
  },
  boddy: {
    height: "75%",
    width: "100%",
  },
  Logo: {
    justifyContent: "center",
    alignSelf: "center",
    height: "100%",
    width: "60%",
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  textview: {
    display: "flex",
    justifyContent: "flex-start",
    alignSelf: "center",
    marginRight: 15,
  },
  localisation: {
    justifyContent: "center",
    alignSelf: "center",
    height: 150,
    width: 150,
    resizeMode: "contain",
    marginTop: 25,
    marginLeft: 10,
  },
  autorisationview: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "30%",
  },
  textButton: {
    color: "black",
    alignSelf: "center",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 24,
  },
  button: {
    justifyContent: "center",
    backgroundColor: themeColors.primaryRedColor,
    borderColor: themeColors.btnGreen,
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    // borderWidth: 2,
    borderRadius: 9,
    color: "black",
    marginTop: 30,
    alignItems: "center",
  },
});

export default AutorisationScreen;
