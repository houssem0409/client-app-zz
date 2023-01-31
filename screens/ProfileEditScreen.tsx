import React, { useEffect } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import ProfileEditForm from "../components/Profile/ProfileEditForm";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";

export const ProfileEditScreen = ({ navigation }: any) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <Pressable
          style={{
            height: "12%",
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
