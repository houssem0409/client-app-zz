import React from "react";
import { Text, StyleSheet, View, Pressable, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import IconDelete from "react-native-vector-icons/MaterialCommunityIcons";
import { OnepizzaZZPriceCaluculate, pizzaCompositionData } from "../../utils";
import { useSelector, useStore } from "react-redux";
import CloseIcon from "react-native-vector-icons/AntDesign";

import { Store } from "redux";
import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import { NavigationContext } from "@react-navigation/native";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalFavorite = ({ setModelHiddenAddress }: props) => {
  const state = useSelector(
    (state: Storage) => state.entities.favoriteSlice.product
  );
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;

  const removeFromFavorite = (prod) => {
    try {
      store.dispatch({
        type: "favoriteSlice/delete",
        payload: { index: state.indexOf(prod) },
      });
    } catch (error) {
      console.log("errorrrr -------------", error);
    }
  };

  const custum = (prod) => {
    if (typeof prod == "object") {
      try {
        store.dispatch({
          type: "basketSlice/delete",
        });
      } catch (error) {
        console.log("error redux store", error);
      }
      try {
        store.dispatch({
          type: "basketSlice/add",
          payload: { selectedPizza: prod },
        });
        setModelHiddenAddress(false);
        navigation.navigate("PizzaTopping");
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };
  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View
          style={{
            width: "98%",
            justifyContent: "flex-start",
            alignSelf: "center",
            height: "8%",
            borderRadius: 15,
            borderStyle: "solid",
            borderColor: themeColors.TextColor,
            backgroundColor: "white",
            padding: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Pressable style={{ flex: 1, height: "100%" }}></Pressable>
            <View style={{ flex: 1, height: 0 }}>
              <View
                style={{
                  flex: 1,
                  width: "40%",
                  borderColor: "rgba(60, 60, 67, 0.3)",
                  borderWidth: 2,
                  height: 0,
                  alignSelf: "center",
                  marginBottom: 5,
                }}
              />
              <View style={{ alignSelf: "center", height: 50 }}>
                <AppText fontSize={18}>Favoris</AppText>
              </View>
            </View>
            <Pressable
              style={{ flex: 1, alignItems: "flex-end" }}
              onPress={() => setModelHiddenAddress(false)}
            >
              <CloseIcon name="close" size={24} />
            </Pressable>
          </View>
        </View>
        <View style={{ height: "70%", marginTop: 5 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {state.length > 0 ? (
              state.map((prod: Pizza, index: any) => (
                <Pressable key={index} style={{ marginBottom: 10 }}>
                  <Pressable
                    onPress={() => custum(prod)}
                    style={styles.favoritePizzaWrapper}
                  >
                    <View
                      testID="pizza-fav-title-test-id"
                      style={styles.PizzaTitle}
                    >
                      <View style={{ width: "80%", flexDirection: "row" }}>
                        <Icon name="star" size={18} />
                        <AppText style={styles.textPizzaTitle}>
                          {prod?.description}
                        </AppText>
                      </View>
                      <Pressable
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 500,
                          backgroundColor: "white",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        onPress={() => removeFromFavorite(prod)}
                      >
                        <IconDelete name="delete" size={22} />
                      </Pressable>
                    </View>
                    <View
                      testID="pizza-description-test-id"
                      style={styles.PizzaDetailsView}
                    >
                      <View
                        style={{
                          width: "85%",
                          alignSelf: "flex-end",
                          justifyContent: "flex-end",
                          paddingLeft: 20,
                        }}
                      >
                        <AppText fontSize={16} fontWeight={600} >
                          {prod?.quantity} X Pizza{" "}
                          {prod.name == "PZZ_Start"
                            ? "Personaliser"
                            : prod.name}{" "}
                          {prod.size}
                        </AppText>
                        <AppText fontSize={12} fontWeight={400} style={{lineHeight: 18}}>{pizzaCompositionData(prod)}</AppText>
                      </View>
                      <View
                        style={{
                          width: "45%",
                          height: "100%",
                          alignItems: "center",
                          padding: 5,
                        }}
                      >
                        <AppText style={styles.pizzaPrice}>
                          {OnepizzaZZPriceCaluculate(prod).toFixed(2)} DT
                        </AppText>
                      </View>
                    </View>
                  </Pressable>
                </Pressable>
              ))
            ) : (
              <View
                style={{
                  alignSelf: "center",
                  justifyContent: "center",
                  height: 250,
                }}
              >
                <AppText fontWeight={700} style={{ textAlign: "center" }}>
                  la liste de favoris est vide !
                </AppText>
                <AppText
                  fontSize={14}
                  fontWeight={400}
                  style={{ textAlign: "center" }}
                >
                  sauvegarder vos meilleurs compositions ici
                </AppText>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "40%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "90%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
  },

  favoritePizzaWrapper: {
    width: "95%",
    alignSelf: "center",
    backgroundColor: themeColors.favoriteCardColor,
    justifyContent: "space-evenly",
    borderRadius: 9,
    borderColor: themeColors.primaryColor,
    borderWidth: 2,
    marginHorizontal: 10,
  },
  PizzaTitle: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 8,
    paddingRight: 10,
  },
  textPizzaTitle: { fontSize: 18, fontWeight: "500", marginLeft: 5 },
  PizzaDetailsView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    width: "80%",
  },
  pizzaQuantity: { fontWeight: "700", fontSize: 18 },
  pizzaPrice: { fontWeight: "700", fontSize: 16 },
});
export default ModalFavorite;
