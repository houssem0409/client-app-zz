import { View , StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";



const QuantityCard = ( {setMyQuantity , myQuantity , sellingType}) => {
    return(
        <View testID="Quantity-card-container-test-id" style={styles.number}>
        <AppButton
        testID="Quantity-card-minus-btn-test-id"
          onPress={() => {
            const newQuantity = myQuantity - 1;
            setMyQuantity(newQuantity);
          }}
          title={"-"}
          color={themeColors.primaryGray}
          textColor={themeColors.TextColor}
          fontSize={18}
          fontWeigth={700}
          style={[
            sellingType == "delivery"
              ? { backgroundColor: themeColors.primaryColor }
              : { backgroundColor: themeColors.primaryViolet },
            styles.moinsBtn,
          ]}
          width="49%"
        />
        <AppText fontSize={18} fontWeight={700}>
          {myQuantity}
        </AppText>
        <AppButton
        testID="Quantity-card-maximus-btn-test-id"
          onPress={() => {
            const newQuantity = myQuantity + 1;
            setMyQuantity(newQuantity);
          }}
          title={"+"}
          color={themeColors.primaryColor}
          textColor={themeColors.TextColor}
          fontSize={18}
          fontWeigth={700}
          style={[
            sellingType == "delivery"
              ? { backgroundColor: themeColors.primaryColor }
              : { backgroundColor: themeColors.primaryViolet },
            styles.moinsBtn,
          ]}
          width="49%"
        />
      </View>
    )
}


const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      height: "90%",
      width: "100%",
    },
    number: {
        height: 50,
        width: 80,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
      },
      moinsBtn: {
        height: 22,
        width: 22,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
      },
  });
  export default QuantityCard