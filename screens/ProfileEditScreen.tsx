import React, { useEffect } from "react";
import {
  StyleSheet,
  View,
  Pressable
} from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import ProfileEditForm from "../components/Profile/ProfileEditForm";
import { themeColors } from "../utils/Theme/Colors";

export const ProfileEditScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
        <Pressable style={{height : "10%" , width : "100%" , justifyContent : "flex-end" , marginLeft : 10}} onPress={() => navigation.navigate('Profile')}>
            <Icon name="left" size={20} color="black"/>
        </Pressable>
       <ProfileEditForm/>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
  },




});
