import React, { useEffect } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  Touchable,
  TouchableOpacity,
  View,
  Button,
  Pressable
} from "react-native";
import ConfirmCode from "../components/ConfirmCode";
import Icon from "react-native-vector-icons/AntDesign";
import ProfileEditForm from "../components/ProfileEditForm";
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
  viewProfileInfo: {
    height: "10%",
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
  textView : {
    height : 48,
    width : "80%",
    backgroundColor : themeColors.secondaryColor,
    margin : 5,
    justifyContent : "center",
    paddingLeft : 20,
    borderRadius : 6,
    shadowColor : "rgba(0, 0, 0, 0.160784)",
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 20,

  },
  textViewAddress : {
    height : 116,
    width : "80%",
    backgroundColor : themeColors.secondaryColor,
    margin : 5,
    justifyContent : "space-between",
    display : "flex",
    flexDirection : "row",
    paddingLeft : 20,
    borderRadius : 6,
    shadowColor : "rgba(0, 0, 0, 0.160784)",
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 20,


    
    
    
  },
  textViewWrapper : {
    height : "100%",
    justifyContent : "center",
    padding : 10,
    
    
  },
  editView : {
    height : 25,
    width : 48,
    backgroundColor : themeColors.primaryColor,
    borderRadius : 2,
    justifyContent : "center",
    alignItems : "center", 
    margin : 10

  },
  textInfo : {
    fontSize: 16,
    fontWeight: "700",
    margin : 2
  },
  editText : {
    fontSize: 12,
    fontWeight: "700",
  }
});
