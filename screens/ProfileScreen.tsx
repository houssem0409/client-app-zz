import React, { useContext, useEffect, useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import IconPencil from "react-native-vector-icons/Feather";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { ScrollView, TextInput } from "react-native-gesture-handler";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AppText from "../components/Buttons/AppText";
import { user } from "../utils/mock/IngrediantFakeData";
import { getProfileInfo } from "../services/User.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { object } from "yup";
import { useIsFocused } from "@react-navigation/native";

export const ProfileScreen = ({ navigation }: any) => {
  const [address, setAddress] = useState(user.address[0].address);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });

  const isFocused = useIsFocused();
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    getProfileInfo(phone).then((response) => {
      if (response.success) {
        setProfileInfo(response.content.client);
      }
    });
  };
  useEffect(() => {
    doGetProfileInfo();
  }, [isFocused]);
  return (
    <View style={{ flex: 1 }}>
      <View testID="profile-screeen-container-test-id" style={styles.container}>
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
            onPress={() => navigation.navigate("ProfileEdit")}
          >
            <IconPencil name="edit-3" size={22} />
          </Pressable>
        </View>
        <ScrollView>
          <View style={styles.textView}>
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
            <AppText
              testID="Profile-screen-email-test-id"
              fontSize={16}
              fontWeight={700}
              style={styles.textInfo}
            >
              {profileInfo.Email}
            </AppText>
          </View>
          {profileInfo ? (
            profileInfo.adresses.map((address: any, index: any) => (
              <View key={index} style={styles.textViewAddress}>
                <View style={styles.textViewWrapper}>
                  <TextInput
                    testID="Profile-screen-input-test-id"
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    value={address.name}
                    onChangeText={(text: React.SetStateAction<string>) =>
                      setAddress(text)
                    }
                  />
                </View>
                {/* <Pressable testID="Profile-screen-edit-address-test-id" style={styles.editView}>
              <Text style={styles.editText}>Edit</Text>
            </Pressable> */}
              </View>
            ))
          ) : (
            <></>
          )}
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
    height: 48,
    width: "80%",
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
  textViewAddress: {
    height: 116,
    width: "80%",
    backgroundColor: themeColors.profileInputBgColor,
    margin: 5,
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
    paddingLeft: 20,
    borderRadius: 6,
    shadowColor: "rgba(0, 0, 0, 0.160784)",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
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
});
