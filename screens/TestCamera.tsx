import { Camera, CameraType } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { themeColors } from "../utils/Theme/Colors";

function TestCamera() {
  const [type, setType] = useState(CameraType.back);
  const [permission, requestPermission] = Camera.useCameraPermissions();

//   if (!permission) ... 

//   if (!permission.granted) ... 

  function toggleCameraType() {
    setType(current => (current === CameraType.back ? CameraType.front : CameraType.back));
  }

  return (
    <View style={{height : "100%" , width : "100%" , backgroundColor : "blue" , justifyContent : "center" , alignItems : "center"}}>
      <Camera  type={type}>
        <View >
          <TouchableOpacity  onPress={toggleCameraType}>
            <Text >Flip Camera</Text>
          </TouchableOpacity>
        </View>
      </Camera>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      height : "100%",
      width : "100%",
      backgroundColor : "#fff"
    },
    header : {
      height : "20%",
      width : "100%",
      display : 'flex',
      flexDirection : "row",
      justifyContent : "space-between"
  
    },
    boddy : {
      height : "80%",
      width : "100%",
  
    },
    Logo: {
      justifyContent: "center",
      alignSelf: "center",
      height: 80,
      width: 80,
      resizeMode: "contain",
      marginTop : 25,
      marginLeft : 10
  
    },
    textview : {
      display : "flex",
      justifyContent : "flex-start",
      alignSelf : "center",
      marginRight : 15
    },
    text : {
      fontSize : 14,
      alignSelf : "flex-end"
  
    }
  
  });
  export default TestCamera;
