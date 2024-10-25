import React from "react";
import { StyleSheet, View, Pressable, ScrollView } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import CloseIcon from "react-native-vector-icons/AntDesign";
import LocationPin from "react-native-vector-icons/MaterialIcons";

import AppText from "../Buttons/AppText";
import CardStore from "../card/CardStore";
import { useSelector } from "react-redux";
interface CStore {
  publicKey: string;
  store: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalChooseStore = ({ setModelHiddenAddress , setInBasketChoose , inBasketChoose }: any) => {
  const stores = useSelector(
    (state: Storage) => state.entities.activeStoresSlice.activeStores
  );

  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Pressable style={styles.pinLocationWrapper}>
              <LocationPin name="location-pin" size={24} />
            </Pressable>
            <View style={styles.titleContent}>
              <View style={styles.titleWrapper}>
                <AppText fontSize={18}>Choisissez un magasin</AppText>
              </View>
            </View>
            <Pressable
              style={styles.closeIconWrapper}
              onPress={() => setModelHiddenAddress(false)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}

            >
              <CloseIcon name="close" size={24} />
            </Pressable>
          </View>
        </View>
        <View>
          <ScrollView showsVerticalScrollIndicator={false}>
            {stores.length > 0 ? (
              stores?.map((currentStore: CStore, index: any) => (
                <View testID="Stores-container-test-id" key={index}>
                  <CardStore
                    currentStore={currentStore}
                    setModalHiden={setModelHiddenAddress}
                    setInBasketChoose={setInBasketChoose}
                  />
                </View>
              ))
            ) : (
              <></>
            )}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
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
  content: {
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
  pinLocationWrapper: {
    flex: 1,
    height: "100%",
  },
  titleContent: {
    flex: 3,
    height: 0,
  },
  titleWrapper: {
    alignSelf: "center",
    height: 50,
  },
  closeIconWrapper: {
    flex: 1,
    alignItems: "flex-end",
  },
});
export default ModalChooseStore;
