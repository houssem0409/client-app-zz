import { View , StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";

import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import { useEffect } from "react";
interface props {
  setMyQuantity: (arg: number) => void;
  sellingType: string;
  myQuantity : number

}
const QuantityCard = ( {setMyQuantity , myQuantity , sellingType} : props) => {
  const store = useStore() as Store;

  const state = useSelector((state : Storage) => state.entities.basketSlice.product)



  useEffect(() => {
      if(state.length > 0){
        setMyQuantity(state[0].quantity)
      }
  }, [])
    return(
        <View testID="Quantity-card-container-test-id" style={styles.number}>
        <AppButton
        testID="Quantity-card-minus-btn-test-id"
          onPress={() => {
            try {
              const newQuantity = myQuantity - 1;
              setMyQuantity(newQuantity);
              store.dispatch({
                type: "basketSlice/updateProductQuantityDecrease",
                payload: { newQuantity: newQuantity },
              });
            } catch (error) {
              console.log(
                "errorrrr ------------------------------------",
                error
              );
            }
          }}
          title={"-"}
          color={themeColors.primaryGray}
          textColor={themeColors.TextColor}
          fontSize={18}
          fontWeigth={700}
          style={[
            sellingType == "delivery"
              ? { backgroundColor: themeColors.yellowGold }
              : { backgroundColor: themeColors.yellowGold },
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
          try {
            const newQuantity = myQuantity + 1;
            setMyQuantity(newQuantity);
            
            store.dispatch({
              type: "basketSlice/updateProductQuantityIncrease",
              payload: { newQuantity: newQuantity },
            });
          } catch (error) {
            console.log(
              "errorrrr ------------------------------------",
              error
            );
          }
        }}
          title={"+"}
          color={themeColors.primaryColor}
          textColor={themeColors.TextColor}
          fontSize={18}
          fontWeigth={700}
          style={[
            sellingType == "delivery"
              ? { backgroundColor: themeColors.yellowGold }
              : { backgroundColor: themeColors.yellowGold },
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