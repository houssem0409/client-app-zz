import React, { useEffect, useState } from "react";
import { View, StyleSheet, Text, Image, Pressable, Modal } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import * as Location from "expo-location";
import { useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getProfileInfo } from "../services/User.service";
import Icon from "react-native-vector-icons/Entypo";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";

function AutorisationScreen(): React.ReactElement {
  const navigation: any = React.useContext(NavigationContext);
  const [locationState, setStateLocation] = useState<any>(null);
  const store = useStore() as Store;
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const { sellingType, networkError, setNetworkError , screenRedirection , setScreenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;

  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    getProfileInfo(phone, token)
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setNetworkError(true);
          setScreenRedirection("Autorisation")
           setLoading(false)
          return;
        }
        if(!response?.success){
           setShowError(true);
           setErrorMessage(response?.message);
           setLoading(false)
           return;

          }
        if (response.success) {
          setProfileInfo(response.content.client);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false)
      })
      .finally(() => {
        setLoading(false);
      });
  };
  async function getLocation(): Promise<void> {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      console.log("Permission to access location was denied");
    }

    const location = await Location.getLastKnownPositionAsync({});

    setStateLocation(location);
    try {
      store.dispatch({
        type: "locationSlice/setLocation",
        payload: {
          latitude: locationState.coords.latitude,
          longtitude: locationState.coords.longitude,
        },
      });
    } catch (error) {
      console.log("error redux store", error);
    } finally {
      passerClick();
    }
  }
  const passerClick = () => {
    if (Boolean(profileInfo?.Email)) {
      navigation.navigate("DrawerNavigation");
    } else {
      navigation.navigate("Register");
    }
  };
  useEffect(() => {
    doGetProfileInfo();
  }, []);
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View testID="container-test-id" style={styles.container}>
        <View style={styles.header}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View
              style={{ height: "100%", width: "50%", justifyContent: "center" }}
            >
              <Pressable onPress={() => navigation.goBack()}>
                <Icon name="chevron-left" size={24} />
              </Pressable>
            </View>
            <View
              style={{
                height: "100%",
                width: "50%",
                justifyContent: "center",
              }}
            >
              <Pressable
                style={{
                  height: 80,
                  width: "30%",
                  alignSelf: "flex-end",
                  justifyContent: "center",
                }}
                onPress={() => passerClick()}
              >
                <Text style={{ alignSelf: "center" }}>Passer</Text>
              </Pressable>
            </View>
          </View>
        </View>
        <View testID="body-test-id" style={{ height: "15%", width: "100%" }}>
          <View style={styles.ViewLogo}>
            <Image
              style={styles.Logo}
              source={require("./../assets/PizzaFactoryLogo.png")}
            />
          </View>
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
              style={{ textAlign: "center" }}
            >
              Autoriser Pizzaie à accéder à votre position ?
            </AppText>
          </View>
          <View style={[styles.autorisationview]}>
            <AppButton
              testID="autorisation-btn-test-id"
              title={"Autoriser"}
              color={themeColors.btnGreen}
              textColor={themeColors.whiteColor}
              fontSize={16}
              fontWeigth={600}
              style={styles.button}
              width="49%"
              onPress={() => getLocation()}
            />
          </View>
        </View>
      </View>
      {/* <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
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
    backgroundColor: themeColors.btnGreen,
    borderColor: themeColors.btnGreen,
    height: WINDOW_HEIGHT * 0.075,
    width: "90%",
    alignSelf: "center",
    borderStyle: "solid",
    borderWidth: 2,
    borderRadius: 9,
    color: "black",
    marginTop: 30,
    alignItems: "center",
  },
});

export default AutorisationScreen;
