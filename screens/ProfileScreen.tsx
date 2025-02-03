import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import IconPencil from "react-native-vector-icons/FontAwesome";

import IconBack from "react-native-vector-icons/Entypo";

import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import { getProfileInfo } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import AnimatedLottieView from "lottie-react-native";
import useAppStateListener from "../utils/useAppStateListener";

export const ProfileScreen = ({ navigation }: any): React.ReactElement => {
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [country, setCountry] = useState("");

  const isFocused = useIsFocused();
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    getProfileInfo(phone, token)
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setNetworkError(true);
          setScreenRedirection("Profile");

          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setProfileInfo(response.content.client);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(() => {
    navigation.setOptions({ tabBarVisible: true });
  }, []);

  useEffect(() => {
    if (isFocused) {
      doGetProfileInfo();
    }
  }, [isFocused]);

  const getCountry = async () => {
    const country = await getFromSecureStorage("country");
    return country;
  };

  useEffect(() => {
    getCountry()
      .then((response) => {
        setCountry(response);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <View testID="profile-screeen-container-test-id" style={styles.container}>
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <View style={styles.wrapper}>
          <Pressable
            testID="Profile-screen-btn-goBack-test-id"
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <IconBack name="chevron-left" size={24} />
          </Pressable>
          <View style={styles.titleContainer}>
            <AppText
              fontSize={18}
              style={{ lineHeight: 27, alignSelf: "center" }}
            >
              Profile
            </AppText>
          </View>
          <Pressable
            disabled={loading}
            onPress={() => navigation.navigate("ProfileEdit", profileInfo)}
            style={styles.editWrapper}
          >
            <IconPencil
              name="edit"
              size={26}
              color="black"
              style={{ alignSelf: "flex-end" }}
            />
          </Pressable>
        </View>
        <View style={styles.horizontaleLine} />
        {loading ? (
          <AnimatedLottieView
            source={require("./.././assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={styles.loadingStyle}
          />
        ) : (
          <View>
            <View style={styles.textView}>
              <View style={{ height: "50%", backgroundColor: "white" }}>
                <AppText
                  fontSize={16}
                  color="#000000"
                  fontWeight={400}
                  style={styles.label}
                >
                  Nom et Prénom
                </AppText>
              </View>
              <View style={{ height: "50%" }}>
                <AppText
                  testID="Profile-screen-name-test-id"
                  fontSize={14}
                  fontWeight={400}
                  style={styles.textInfo}
                >
                  {profileInfo.FullName}
                </AppText>
              </View>
            </View>

            <View style={styles.textView}>
              <View style={{ height: "50%", backgroundColor: "white" }}>
                <AppText
                  fontSize={16}
                  color="#000000"
                  fontWeight={400}
                  style={styles.label}
                >
                  Email{" "}
                </AppText>
              </View>
              <View style={{ height: "50%" }}>
                <AppText
                  testID="Profile-screen-email-test-id"
                  fontSize={14}
                  fontWeight={400}
                  style={styles.textInfo}
                >
                  {profileInfo.Email}
                </AppText>
              </View>
            </View>
            <View style={styles.textView}>
              <View style={{ height: "50%", backgroundColor: "white" }}>
                <AppText
                  fontSize={16}
                  color="#000000"
                  fontWeight={400}
                  style={styles.label}
                >
                  Téléphone{" "}
                </AppText>
              </View>
              <View style={{ height: "50%" }}>
                {country == "Tunisia" ? (
                  <AppText
                    testID="Profile-screen-phone-test-id"
                    fontSize={14}
                    fontWeight={400}
                    style={styles.textInfo}
                  >
                    +216 {profileInfo?.phoneNumber.substring(0, 2)}{" "}
                    {profileInfo?.phoneNumber.substring(2, 5)}{" "}
                    {profileInfo?.phoneNumber.substring(5, 8)}
                  </AppText>
                ) : (
                  <AppText
                  testID="Profile-screen-phone-test-id"
                  fontSize={14}
                  fontWeight={400}
                  style={styles.textInfo}
                >
                  +1 {profileInfo?.phoneNumber}
                 
                </AppText>
                )}
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    paddingHorizontal: 5,
  },
  viewProfileInfo: {
    height: "15%",
    width: "90%",
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    padding: 10,
    marginTop: 50,
  },
  textProfileInfo: {
    fontSize: 18,
    fontWeight: "700",
  },
  textView: {
    height: WINDOW_HEIGHT * 0.08,
    width: "100%",
    margin: 10,
    justifyContent: "center",
    paddingHorizontal: 5,
    borderRadius: 6,
  },

  textViewWrapper: {
    height: "100%",
    justifyContent: "center",
    padding: 10,
    width: "60%",
    margin: 10,
  },
  editView: {
    height: 25,
    width: 48,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 2,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  textInfo: {
    fontSize: 16,
    margin: 2,
  },
  editText: {
    fontSize: 12,
    fontWeight: "700",
  },
  label: {
    lineHeight: 24,
    color: "black",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
  loadingStyle: {
    alignSelf: "center",
    width: "60%",
    justifyContent: "center",
    marginTop: "25%",
    height: "40%",
  },
  horizontaleLine: {
    width: "100%",
    borderWidth: 0.2,
    borderColor: "#F3F3F3",
    marginBottom: 10,
  },
  wrapper: {
    width: "100%",
    height: "10%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  backBtn: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
  titleContainer: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
  editWrapper: {
    height: 60,
    width: "100%",
    justifyContent: "flex-end",
    flex: 1,
  },
});
