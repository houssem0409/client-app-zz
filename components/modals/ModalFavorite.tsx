import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { themeColors } from "../../utils/Theme/Colors";
import IconDelete from "react-native-vector-icons/MaterialCommunityIcons";
import {
  OnepizzaZZFavPriceCaluculate,
  pizzaCompositionData,
} from "../../utils";
import { useSelector, useStore } from "react-redux";
import BackIcon from "react-native-vector-icons/Ionicons";

import { Store } from "redux";
import AppText from "../Buttons/AppText";
import Pizza from "../../utils/interfaces/Pizza";
import { NavigationContext } from "@react-navigation/native";
import DefaultPizzaCommande from "../PizzaCards/DefaultPizzaCommande";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalFavorite = ({ setModelHiddenAddress }: props) => {
  const state = useSelector(
    (state: Storage) => state?.entities?.favoriteSlice?.product
  );
  const [showModalDetail, setShowModalDetail] = useState(false);
  const [selectedProd, setSelectedProd] = useState(null);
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

  const openDetail = (prod: any) => {
    // setModelHiddenAddress(false);
    setShowModalDetail(true);
    setSelectedProd(prod);
  };

  return (
    <>
      <View
        testID="ModalbackgroundTouch"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
        <View style={[styles.container]}>
          <View style={styles.wrapper}>
            <View
              style={[
                Platform.OS == "ios" ? { marginTop: 25 } : {},
                styles.header,
              ]}
            >
              <Pressable
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={{ flex: 1, alignItems: "flex-start" }}
                onPress={() => setModelHiddenAddress(false)}
              >
                <BackIcon name="arrow-back" size={24} />
              </Pressable>
              <View style={{ flex: 1, height: 0 }}>
                <View style={{ alignSelf: "center", height: 50 }}>
                  <AppText fontSize={18}>Favoris</AppText>
                </View>
              </View>
              <Pressable style={{ flex: 1, height: "100%" }}></Pressable>
            </View>
          </View>
          <View style={{ height: "70%" }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {state.length > 0 ? (
                state.map((prod: Pizza, index: any) => (
                  <Pressable key={index} style={{ marginBottom: 10 }}>
                    <Pressable
                      onPress={() => openDetail(prod)}
                      style={styles.favoritePizzaWrapper}
                    >
                      <View
                        testID="pizza-fav-title-test-id"
                        style={styles.PizzaTitle}
                      >
                        <View style={{ width: "80%", flexDirection: "row" }}>
                          <Icon name="star" size={18} />
                          <AppText
                            fontSize={16}
                            fontWeight={600}
                            style={{ marginLeft: 10 }}
                          >
                            {prod?.quantity} X Pizza {prod.description}{" "}
                            {prod.size}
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
                            alignSelf: "flex-start",
                            justifyContent: "flex-end",
                            flex: 5,
                          }}
                        >
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={{ lineHeight: 18, marginLeft: 10 }}
                          >
                            {pizzaCompositionData(prod)}
                          </AppText>
                        </View>
                        <View
                          style={{
                            height: 40,
                            alignItems: "center",
                            padding: 5,
                            flexDirection: "row",
                          }}
                        >
                          <View
                            style={{
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <AppText fontSize={16} fontWeight={600}>
                              {
                                OnepizzaZZFavPriceCaluculate(prod)
                                  .toString()
                                  .split(".")[0]
                              }
                              <AppText fontSize={12} fontWeight={500}>
                                ,
                                {OnepizzaZZFavPriceCaluculate(prod)
                                  .toString()
                                  .split(".")[1]
                                  .substring(0, 3)}{" "}
                              </AppText>
                            </AppText>
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  </Pressable>
                ))
              ) : (
                <View style={styles.successWrapper}>
                  <AppText fontWeight={600} style={{ textAlign: "center" }}>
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

      <DefaultPizzaCommande
        setModalHidden={setShowModalDetail}
        setModelHiddenAddress={setModelHiddenAddress}
        selectedPizza={selectedProd}
        modalhidden={showModalDetail}
        setPizzaSize={() => {}}
        dosetMyQuantity={() => {}}
        isFavorite={true}
      />
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "0%",
    width: "100%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "100%",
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
    paddingVertical: 10,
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
    paddingLeft: 30,
    paddingRight: 10,
  },
  pizzaQuantity: { fontWeight: "700", fontSize: 18 },
  pizzaPrice: { fontWeight: "700", fontSize: 16 },
  wrapper: {
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "8%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  successWrapper: {
    alignSelf: "center",
    justifyContent: "center",
    height: 250,
  },
});
export default ModalFavorite;
