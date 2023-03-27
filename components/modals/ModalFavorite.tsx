import React from "react";
import { Text, StyleSheet, View, Pressable, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import IconClose from "react-native-vector-icons/AntDesign";
import { OnepizzaZZPriceCaluculate, pizzaCompositionData } from "../../utils";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import AppButton from "../Buttons/AppButton";
import AppText from "../Buttons/AppText";
interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalFavorite = ({ setModelHiddenAddress }: props) => {
  const state = useSelector(
    (state: Storage) => state.entities.favoriteSlice.product
  );
  const store = useStore() as Store;

  const removeFromFavorite = (prod) => {
    try {
      store.dispatch({
        type: "favoriteSlice/delete",
        payload: { index: state.indexOf(prod) },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View style={{ alignSelf: "flex-end", marginBottom: 15 }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={{ height: "70%", marginTop: 5 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {state.length > 0 ? (
              state.map((prod: any, index: any) => (
                <View key={index} style={{ marginBottom: 10 }}>
                  <Pressable style={styles.favoritePizzaWrapper}>
                    <View
                      testID="pizza-fav-title-test-id"
                      style={styles.PizzaTitle}
                    >
                      <View style={{ width: "90%", flexDirection: "row" }}>
                        <Icon name="star" size={18} />
                        <Text style={styles.textPizzaTitle}>
                          {prod?.description}
                        </Text>
                      </View>
                      <Pressable
                        style={{ width: "10%" }}
                        onPress={() => removeFromFavorite(prod)}
                      >
                        <IconClose name="closecircleo" size={22} />
                      </Pressable>
                    </View>
                    <View
                      testID="pizza-description-test-id"
                      style={styles.PizzaDetailsView}
                    >
                      <View style={{ width: "85%" }}>
                        <Text style={styles.pizzaQuantity}>
                          {prod?.quantity} X {prod.name} {prod.size}
                        </Text>
                        <Text>{pizzaCompositionData(prod)}</Text>
                      </View>
                      <View
                        style={{
                          width: "45%",
                          height: "100%",
                          alignItems: "center",
                          padding: 5,
                        }}
                      >
                        <Text style={styles.pizzaPrice}>
                          {OnepizzaZZPriceCaluculate(prod).toFixed(2)} DT
                        </Text>
                      </View>
                    </View>
                  </Pressable>
                </View>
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
                  ajouter vos meilleurs compositions ici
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
    padding: 10,
  },
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "60%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  favoritePizzaWrapper: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: themeColors.favoriteCardColor,
    justifyContent: "space-evenly",
    borderRadius: 9,
    borderColor: themeColors.primaryColor,
    borderWidth: 2,
  },
  PizzaTitle: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 8,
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
