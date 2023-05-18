import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React, { useEffect, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { getPizzaBySize } from "../services/Pizza.service";
import Pizza from "../utils/interfaces/Pizza";
import { themeColors } from "../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import AppText from "./Buttons/AppText";

interface CPriceSize {
  size: string;
  price: number;
}

interface props {
  sellingType: string;
  pizzaPriceSize: CPriceSize;
  handlePizzaSize: (args: CPriceSize) => void;
}

const SizeButtons = ({
  sellingType,
  handlePizzaSize,
  pizzaPriceSize,
}: props) => {

  const [smallPizza, setSmallPizza] = useState<Pizza>();
  const [mediumPizza, setMediumPizza] = useState<Pizza>();
  const [largePizza, setLargePizza] = useState<Pizza>();
  const {  networkError, setNetworkError , setScreenRedirection , screenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const [showError , setShowError] = useState(false)
   const [ErrorMessage , setErrorMessage] = useState("")

  useEffect(() => {
    if (state.length > 0) {
      getPizzaBySize(state[0].name, "Small")
        .then((response) => {
          if(response.status == 500){
            setScreenRedirection("PizzaSize")
            setNetworkError(true)
            return
          }
          if (!response.success) {
            setShowError(true)
            setErrorMessage(response.message)
            return;
          }
          if (response.success) {
            setSmallPizza(response.content.pizzas);
          }
        })
        .catch((error) => {
          console.log(error);
        });
      getPizzaBySize(state[0].name, "Medium")
        .then((response) => {
          if(response.status == 500){
            setScreenRedirection("PizzaSize")
            setNetworkError(true)

            return
          }
          if (!response.success) {
            setShowError(true)
            setErrorMessage(response.message)
            return;
          }
          if (response.success) {
            setMediumPizza(response.content.pizzas);
          }
        })
        .catch((error) => {
          console.log(error);
        });
      getPizzaBySize(state[0].name, "Large")
        .then((response) => {
          if(response.status == 500){
            setScreenRedirection("PizzaSize")

            setNetworkError(true)
            return
          }
          if (!response.success) {
            setShowError(true)
            setErrorMessage(response.message)

            return;
          }
          if (response.success) {
            setLargePizza(response.content.pizzas);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, []);


  return (
    <View testID="container-test-id" style={styles.sizesView}>
      <Pressable
        testID="btn-pizza-size-20-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize?.size == "Small"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : {
                  backgroundColor: themeColors.unSelectedSizeColor,
                  borderColor: "#FEBF3F",
                  borderWidth: 1,
                }
            : pizzaPriceSize?.size == "Small"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : {
                backgroundColor: themeColors.unSelectedSizeColor,
                borderColor: "#FEBF3F",
                borderWidth: 1,
              },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Small", price: 4 })}
      >
        <View
          style={{
            height: "50%",
            width: "100%",
            alignSelf: "center",
            justifyContent: "flex-end",
          }}
        >
          <AppText
            fontWeight={700}
            fontSize={28}
            style={[{ alignSelf: "center" }, styles.textSize]}
          >
            20 <AppText fontWeight={400}> cm</AppText>
          </AppText>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            paddingHorizontal: 7,
          }}
        >
          <AppText
            fontSize={12}
            fontWeight={pizzaPriceSize.size == "Small" ? 700 : 400}
            style={{ textAlign: "left", lineHeight: 21 }}
          >
            Small
          </AppText>
          <AppText
            fontSize={12}
            fontWeight={pizzaPriceSize.size == "Small" ? 700 : 400}
            style={{ textAlign: "right", lineHeight: 21 }}
          >
            {smallPizza != undefined ? smallPizza.Price : null} DT
          </AppText>
        </View>
      </Pressable>
      <Pressable
        testID="btn-pizza-size-30-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize?.size == "Medium"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : {
                  backgroundColor: themeColors.unSelectedSizeColor,
                  borderColor: "#FEBF3F",
                  borderWidth: 1,
                }
            : pizzaPriceSize?.size == "Medium"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : {
                backgroundColor: themeColors.unSelectedSizeColor,
                borderColor: "#FEBF3F",
                borderWidth: 1,
              },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Medium", price: 6 })}
      >
        <View
          style={{
            height: "50%",
            width: "100%",
            alignSelf: "center",
            justifyContent: "flex-end",
          }}
        >
          <AppText
            fontWeight={700}
            fontSize={28}
            style={[{ alignSelf: "center" }, styles.textSize]}
          >
            30 <AppText fontWeight={400}> cm</AppText>
          </AppText>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            paddingHorizontal: 7,
          }}
        >
          <AppText
            fontSize={12}
            fontWeight={pizzaPriceSize.size == "Medium" ? 700 : 400}
            style={{ textAlign: "left", lineHeight: 21 }}
          >
            Medium
          </AppText>
          <AppText
            fontSize={12}
            fontWeight={pizzaPriceSize.size == "Medium" ? 700 : 400}
            style={{ textAlign: "right", lineHeight: 21 }}
          >
            {mediumPizza != undefined ? mediumPizza.Price : null} DT
          </AppText>
        </View>
      </Pressable>
      <Pressable
        testID="btn-pizza-size-40-test-id"
        style={[
          sellingType == "delivery"
            ? pizzaPriceSize.size == "Large"
              ? {
                  backgroundColor: themeColors.yellowGold,
                }
              : {
                  backgroundColor: themeColors.unSelectedSizeColor,
                  borderColor: "#FEBF3F",
                  borderWidth: 1,
                }
            : pizzaPriceSize.size == "Large"
            ? {
                backgroundColor: themeColors.yellowGold,
              }
            : {
                backgroundColor: themeColors.unSelectedSizeColor,
                borderColor: "#FEBF3F",
                borderWidth: 1,
              },
          styles.btnSize,
        ]}
        onPress={() => handlePizzaSize({ size: "Large", price: 8 })}
      >
        <View
          style={{
            height: "50%",
            width: "100%",
            alignSelf: "center",
            justifyContent: "flex-end",
          }}
        >
          <AppText
            fontWeight={700}
            fontSize={28}
            style={[{ alignSelf: "center" }, styles.textSize]}
          >
            42 <AppText fontWeight={400}> cm</AppText>
          </AppText>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            paddingHorizontal: 7,
          }}
        >
          <AppText
            fontSize={12}
            fontWeight={pizzaPriceSize.size == "Large" ? 700 : 400}
            style={{ textAlign: "left", lineHeight: 21 }}
          >
            Large
          </AppText>
          <AppText
            fontSize={12}
            style={{ textAlign: "right", lineHeight: 21 }}
            fontWeight={pizzaPriceSize.size == "Large" ? 700 : 400}
          >
            {largePizza != undefined ? largePizza.Price : null} DT
          </AppText>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  sizesView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: WINDOW_HEIGHT * 0.125,
    width: "100%",
  },
  btnSize: {
    height: WINDOW_HEIGHT * 0.125,
    width: "27%",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 6,
    borderStyle: "solid",
    paddingVertical: 5,
  },
  textSize: {
    lineHeight: 42,
  },
  textcm: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 17,
  },
});
export default SizeButtons;
