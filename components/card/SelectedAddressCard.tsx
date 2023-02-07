import { Pressable, View , StyleSheet } from "react-native"
import { themeColors } from "../../utils/Theme/Colors"
import AppText from "../Buttons/AppText"



const SelectedAddressCard = ({add} : any) => {
    return(
        <View>
        <AppText
          fontSize={14}
          fontWeight={700}
          color={themeColors.grayBorderInput}
        >
          Selcted address
        </AppText>
        <Pressable
          style={styles.container}
        >
          <AppText fontSize={16} fontWeight={400}>
            {add.address}
          </AppText>
        </Pressable>
      </View>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: themeColors.greenBgAddressSelected,
        borderColor: "#159B7B",
        borderWidth: 3,
        height: 65,
        justifyContent: "center",
        alignItems: "flex-start",
        padding: 5,
        borderRadius: 6,
        marginTop: 5,
        paddingLeft: 15,
      },
 
  });

export default SelectedAddressCard