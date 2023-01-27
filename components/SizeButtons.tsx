import { Pressable, Text, View , StyleSheet } from "react-native"
import { themeColors } from "../utils/Theme/Colors"



const SizeButtons = ({pizzaPriceSize , sellingType , handlePizzaSize } : any) => {
    return(
        <View style={styles.sizesView}>
        <Pressable
          style={[
            sellingType == "delivery" ? 
            pizzaPriceSize.size == 20
              ? {
                  backgroundColor: themeColors.primaryColor,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor } : 
              pizzaPriceSize.size == 20 
              ? {
                  backgroundColor: themeColors.primaryViolet,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor },
            styles.btnSize,
          ]}
          onPress={() => handlePizzaSize({ size: 20, price: 4 })}
        >
          <Text style={styles.textSize}>20 cm</Text>
          <Text style={styles.textcm}>4 DT</Text>
        </Pressable>
        <Pressable
          style={[
            sellingType == "delivery" ? 
            pizzaPriceSize.size == 30
              ? {
                  backgroundColor: themeColors.primaryColor,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor } : 
              pizzaPriceSize.size == 30
              ? {
                  backgroundColor: themeColors.primaryViolet,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor },
            styles.btnSize,
          ]}
          onPress={(e) => handlePizzaSize({ size: 30, price: 6 })}
        >
          <Text style={styles.textSize}>30 cm</Text>
          <Text style={styles.textcm}>6 DT</Text>
        </Pressable>
        <Pressable
          style={[
            sellingType == "delivery" ? 
            pizzaPriceSize.size == 42 
              ? {
                  backgroundColor: themeColors.primaryColor,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor } : 
              pizzaPriceSize.size == 42 
              ? {
                  backgroundColor: themeColors.primaryViolet,
                  borderWidth: 1,
                }
              : { backgroundColor: themeColors.unSelectedSizeColor },
            styles.btnSize,
          ]}
          onPress={(e) => handlePizzaSize({ size: 42, price: 8 })}
        >
          <Text style={styles.textSize}>42 cm</Text>
          <Text style={styles.textcm}>8 DT</Text>
        </Pressable>
      </View>
    )
}

const styles = StyleSheet.create({
   
  
  
  
   
   
  
  
  
    sizesView: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-evenly",
      alignItems: "center",
      height: "80%",
      width: "100%",
    },
    btnSize: {
      height: 80,
      width: 78,
      justifyContent: "space-evenly",
      alignItems: "center",
      borderRadius: 6,
      borderColor: "#707070",
      borderStyle: "solid",
    },
    textSize: {
      fontSize: 19,
      fontWeight: "700",
      lineHeight: 23,
    },
    textcm: {
      fontSize: 14,
      fontWeight: "700",
      lineHeight: 17,
    },
  
   
 
  });
export default SizeButtons  