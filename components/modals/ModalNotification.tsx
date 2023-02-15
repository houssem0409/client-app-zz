import {
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
} from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";
import AppText from "../Buttons/AppText";
import IconClose from "react-native-vector-icons/AntDesign"
import { useEffect } from "react";
const ModalNotification = ({ message, title , setShowSuccess } : any) => {

  
  return <View style={styles.container}>
    <AppText fontSize={14} color="black" style={styles.text}>{title} </AppText>
    <IconClose name="closecircleo" size={18} onPress={() => setShowSuccess(false)}/>
  </View>;
};
const styles = StyleSheet.create({
  container: {
    width: "70%",
    backgroundColor: "#E1F2EE",
    height: 20,
    position: "absolute",
    zIndex: 2,
    justifyContent : "space-evenly",
    alignItems : "center", 
    marginTop : "32%",
    alignSelf : "center",
    borderRadius : 20,
    paddingLeft : 5,
    flexDirection : "row",
    
     
    

  },
  text : {
    color : "black", 
    
  }


});

export default ModalNotification;
