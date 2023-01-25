import React, { useEffect } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import Footer from "../components/footer/Footer";
import ProfileEditForm from "../components/Profile/ProfileEditForm";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

export const ProfileEditScreen = ({ navigation }: any) => {
  const {  setSellingType, sellingType, selectedTab, setSelectedTab } =
  React.useContext(TodoContext) as TodoContextType;
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <Pressable
          style={{
            height: "10%",
            width: "100%",
            justifyContent: "flex-end",
            marginLeft: 10,
          }}
          onPress={() => navigation.navigate("Profile")}
        >
          <Icon name="left" size={20} color="black" />
        </Pressable>
        <View style={{ height: "90%" }}>
          <ProfileEditForm />
        </View>
      </View>
      <View
        style={{
          height: "10%",
          backgroundColor: "white",
          shadowColor: "#e2e2e2",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          elevation: 5,
          borderTopWidth: 0.6,
        }}
      >
             <Footer setSelectedTab={setSelectedTab}/>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "95%",
  },
});
