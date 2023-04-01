import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import IconPencil from "react-native-vector-icons/Feather";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import { getProfileInfo } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import Spinner from "react-native-loading-spinner-overlay/lib";

export const ProfileScreen = ({ navigation }: any): React.ReactElement => {
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const isFocused = useIsFocused();
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    getProfileInfo(phone, token)
      .then((response) => {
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
    doGetProfileInfo();
  }, [isFocused]);
  return (
    <View style={{ flex: 1 }}>
      <View testID="profile-screeen-container-test-id" style={styles.container}>
        <Spinner
          visible={loading}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        />
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <Pressable
          testID="Profile-screen-btn-goBack-test-id"
          style={{
            height: 60,
            width: "100%",
            justifyContent: "flex-end",
          }}
          onPress={() => navigation.goBack()}
        >
          <Icon name="left" size={20} color="black" />
        </Pressable>

        <View
          testID="Profile-screen-title-test-id"
          style={styles.viewProfileInfo}
        >
          <AppText
            fontSize={18}
            fontWeight={700}
            style={styles.textProfileInfo}
          >
            Informations de profile
          </AppText>
          <Pressable
            testID="Profile-screen-btn-edit-test-id"
            onPress={() => navigation.navigate("ProfileEdit", profileInfo)}
          >
            <IconPencil name="edit-3" size={22} />
          </Pressable>
        </View>
        <ScrollView>
          <View style={styles.textView}>
            <AppText fontSize={12} fontWeight={400} style={styles.label}>
              Nom et Prénom
            </AppText>
            <AppText
              testID="Profile-screen-name-test-id"
              fontSize={16}
              fontWeight={700}
              style={styles.textInfo}
            >
              {profileInfo.FullName}
            </AppText>
          </View>
          <View style={styles.textView}>
            <AppText fontSize={12} fontWeight={400} style={styles.label}>
              Téléphone{" "}
            </AppText>

            <AppText
              testID="Profile-screen-phone-test-id"
              fontSize={16}
              fontWeight={700}
              style={styles.textInfo}
            >
              +216 {profileInfo.phoneNumber}
            </AppText>
          </View>
          <View style={styles.textView}>
            <AppText fontSize={12} fontWeight={400} style={styles.label}>
              Email{" "}
            </AppText>

            <AppText
              testID="Profile-screen-email-test-id"
              fontSize={16}
              fontWeight={700}
              style={styles.textInfo}
            >
              {profileInfo.Email}
            </AppText>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
    paddingLeft: 30,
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
    width: "90%",
    backgroundColor: themeColors.profileInputBgColor,
    margin: 10,
    justifyContent: "center",
    paddingLeft: 20,
    borderRadius: 6,
    shadowColor: "rgba(0, 0, 0, 0.160784)",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 20,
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
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
