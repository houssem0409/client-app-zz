import { Pressable, Text, View , StyleSheet} from "react-native"
import MapView from "react-native-maps"
import { themeColors } from "../../utils/Theme/Colors"
import AppTextInput from "../Buttons/AppTextInput"



const ModalAddAddress = ({setModelHiddenAddress}) => {
    return (
        <View
        testID="ModalbackgroundTouch-edit-address-test-id"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <View style={styles.highContainer}>
          <View style={{ alignSelf: "flex-end", height: "5%" }}>
            <Pressable onPress={() => setModelHiddenAddress(false)}>
              <Text>Fermer</Text>
            </Pressable>
          </View>
          <View style={[styles.container]}>
        <View testID="container-add-address-test-id" style={styles.modalWrapper}>
      <Text style={styles.addressText}>Address </Text>
      <AppTextInput
        textAlignVertical="center"
        inputStyle={styles.input}
        placeholder="N452 Rue Cote d'Azure Sahloul"
      />
      <View style={styles.mapWrapper}>
        <MapView style={styles.map} />

        <Pressable
        testID="btn-save-add-address-test-id"
          style={styles.btnSavePressable}
         
        >
          <Text style={styles.btnSaveText}>Save</Text>
        </Pressable>
      </View>
    </View>
    </View>
      </View>
    </View>
    )
}

const styles = StyleSheet.create({
    map: {
      height: "100%",
      width: "100%",
      borderRadius: 16,
    },
    mapWrapper: {
      height: "90%",
      width: "90%",
      alignSelf: "center",
      borderRadius: 16,
      backgroundColor: "pink",
    },
    modalWrapper: { height: "50%", width: "100%" },
    addressText: {
      fontSize: 18,
      fontWeight: "700",
      marginLeft: 18,
      marginBottom: 5,
    },
    btnSavePressable: {
      height: 48,
      width: "90%",
      alignSelf: "center",
      justifyContent: "center",
      backgroundColor: themeColors.btnGreen,
      bottom: 0,
  
      borderRadius: 6,
      borderColor: themeColors.btnGreen,
      borderStyle: "solid",
      alignItems: "center",
      marginTop: 40,
      borderWidth: 2,
    },
    btnSaveText: {
      fontSize: 20,
      fontWeight: "700",
      color: themeColors.whiteColor,
    },
    input: {
      height: 65,
      width: "90%",
      alignSelf: "center",
      borderColor: themeColors.grayBorderInput,
      borderWidth: 1,
      borderRadius: 14,
      marginBottom: 10,
    },
    container: {
        width: "98%",
        justifyContent: "flex-start",
        alignSelf: "center",
        height: "85%",
      },
    
    
      highContainer: {
        marginTop: "30%",
        width: "98%",
        justifyContent: "flex-start",
        alignSelf: "center",
        height: "95%",
        borderRadius: 15,
        borderStyle: "solid",
        borderColor: themeColors.TextColor,
        backgroundColor: "white",
        padding: 10,
      },
  });
  
  export default ModalAddAddress;
  