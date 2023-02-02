import { Modal, Pressable, Text, TextInput, View , StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import Icon from "react-native-vector-icons/Entypo";
import IconAnt from "react-native-vector-icons/AntDesign";
import AppText from "../Buttons/AppText";

const ModalNotification = ({ message, title }) => {
  return (
    <View
      testID="container-save-as-test-id"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View
        style={styles.container}
      >
        <View
          style={styles.wrapper}
        >
          <View
            style={styles.textWrapper}
          >
            <AppText fontSize={18} fontWeight={700}>
              {title}
            </AppText>
            <AppText fontSize={18} fontWeight={700} color="green">
              {message}
            </AppText>
          </View>
          <View
            style={styles.buttonWrapper}
          >
            <Pressable
              testID="btn-close-modal-test-id"
              hitSlop={20}
              style={styles.btn}
            >
              <IconAnt name="close" size={18} style={{ fontWeight: "700" }} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
    container: {
        height: "70%",
        width: "90%",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        marginTop: "30%",
        alignSelf: "center",
        marginBottom: "20%",
      },
  
    wrapper: {
        height: 94,
        width: 375,
        backgroundColor: "#FFFBF6;",
        marginBottom: "70%",
        borderRadius: 10,
        justifyContent: "space-evenly",
        flexDirection: "row",
      },
      textWrapper : {
        width: "80%",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        alignSelf: "center",
        paddingLeft: "10%",
      }
      ,
       buttonWrapper : {
        width: "20%",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        alignSelf: "center",
        paddingRight: "10%",
        paddingBottom: "5%",
      },
      btn : {
        alignSelf: "flex-end",
        height: 15,
        width: 15,
        marginRight: 5,
        justifyContent: "flex-start",
      }
    });

export default ModalNotification;
