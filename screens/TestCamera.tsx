import { Camera, CameraType } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
  
  
  });
  export default TestCamera;
