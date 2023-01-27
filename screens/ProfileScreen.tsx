import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import IconPencil from "react-native-vector-icons/Feather";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { TextInput } from "react-native-gesture-handler";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import AppText from "../components/Buttons/AppText";
import Footer from "../components/footer/Footer";

export const ProfileScreen = ({ navigation }: any) => {
  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  const [address, setAddress] = useState(userData.address[0].address);
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <Pressable
          style={{
            height: 60,
            width: "100%",
            justifyContent: "flex-end",
          }}
          onPress={() => navigation.goBack()}
        >
          <Icon name="left" size={20} color="black" />
        </Pressable>

        <View style={styles.viewProfileInfo}>
          <AppText
            fontSize={18}
            fontWeight={700}
            style={styles.textProfileInfo}
          >
            Informations de profile
          </AppText>
          <Pressable onPress={() => navigation.navigate("ProfileEdit")}>
            <IconPencil name="edit-3" size={22} />
          </Pressable>
        </View>
        <KeyboardAwareScrollView>
          <View style={styles.textView}>
            <AppText fontSize={16} fontWeight={700} style={styles.textInfo}>
              {userData.name}
            </AppText>
          </View>
          <View style={styles.textView}>
            <AppText fontSize={16} fontWeight={700} style={styles.textInfo}>
              {userData.lastName}
            </AppText>
          </View>
          <View style={styles.textView}>
            <AppText fontSize={16} fontWeight={700} style={styles.textInfo}>
              +216 {userData.phoneNumber}
            </AppText>
          </View>
          <View style={styles.textView}>
            <AppText fontSize={16} fontWeight={700} style={styles.textInfo}>
              {userData.email}
            </AppText>
          </View>
          <View style={styles.textViewAddress}>
            <View style={styles.textViewWrapper}>
              <TextInput
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                value={address}
                onChangeText={(text: React.SetStateAction<string>) =>
                  setAddress(text)
                }
              />
            </View>
            <Pressable style={styles.editView}>
              <Text style={styles.editText}>Edit</Text>
            </Pressable>
          </View>
        </KeyboardAwareScrollView>
      </View>
      <View
        style={{
          height: "10%",
          backgroundColor: "white",
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#e2e2e2",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 5,
        }}
      >
        <Footer setSelectedTab={setSelectedTab} />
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
    backgroundColor: themeColors.secondaryColor,
    margin: 5,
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
    backgroundColor: themeColors.secondaryColor,
    margin: 5,
    justifyContent: "space-between",
    display: "flex",
    flexDirection: "row",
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
