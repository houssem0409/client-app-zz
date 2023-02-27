import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View, Modal } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import DefaultPizzaList from "../components/card/DefaultPizzaList";
import { getPizzaCatalogue } from "../services/User.service";
import ModalFavorite from "../components/modals/ModalFavorite";
import Pizza from "../utils/interfaces/Pizza";
import { useIsFocused } from "@react-navigation/native";
import { useStore } from "react-redux";
import { Store } from "redux";
export const PizzaDefaultScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modalhidden, setModalHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
  const [myQuantity, setMyQuantity] = useState(1);
  const [pizzaSize, setPizzaSize] = useState<string>("Medium");
  const navigation: any = React.useContext(NavigationContext);
  const [selectedPizza, setSelectedPizza] = useState({ title: "Start" });
  const [catalogue, setCatalogue] = useState<Pizza[]>([]);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);

  const doGetPizzaCatalogue = () => {
    getPizzaCatalogue()
      .then((response) => {
        if (response.success) {
          setCatalogue(response.content.pizzas);
        }
      })
      .catch((error) => {
        console.log(error);
      });
    // resetStore();
  };
  const isFocused = useIsFocused();

  const store = useStore() as Store;

  const dosetMyQuantity = (quantity : any) => {
    
    setMyQuantity(quantity)

  }

  const resetStore = () => {
    try {
      store.dispatch({
        type: "basketSlice/delete",
        payload: {},
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };

  if (isFocused == true) {
    resetStore();
  }
  useEffect(() => {
    setMyQuantity(1)
    doGetPizzaCatalogue();
  }, [isFocused]);


  return (
    <View style={{ flex: 1 }}>
      <View
        testID="Pizza-default-screen-container-test-id"
        style={[styles.container]}
      >
        <View style={{ height: "100%", width: "100%" }}>
          <View testID="Pizza-default-header-test-id" style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View testID="Pizza-default-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>

          <View
            testID="Pizza-default-list-test-id"
            style={{
              height: "75%",
              justifyContent: "center",
              width: "100%",
              alignSelf: "center",
            }}
          >
            <DefaultPizzaList
              catalogue={catalogue}
              setModalHidden={setModalHidden}
              sellingType={sellingType}
              setSelectedPizza={setSelectedPizza}
              setModalFavoriteHidden={setModalFavoriteHidden}
            />
          </View>
        </View>
      </View>
      <View style={{ width: "100%" }} testID="Pizza-default-modal-test-id">
        <DefaultPizzaCommande
          setModalHidden={setModalHidden}
          modalhidden={modalhidden}
          state={state}
          setState={setState}
          setPrepare={setPrepare}
          setPizzaSize={setPizzaSize}
          dosetMyQuantity={dosetMyQuantity}
          myQuantity={myQuantity}
          pizzaSize={pizzaSize}
          selectedPizza={selectedPizza}
          setSelectedPizza={setSelectedPizza}
        />
      </View>
      <View testID="Pizza-default-modal-edit-address-test-id">
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalEditAddress
            setModelHiddenAddress={setModelHiddenAddress}
            modelHiddenAddress={modelHiddenAddress}
          />
        </Modal>
      </View>
      <View testID="Pizza-topping-favorite-modal-test-id">
        <Modal
          visible={modalFavoriteHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalFavorite
            setModelHiddenAddress={setModalFavoriteHidden}
            modelHiddenAddress={modalFavoriteHidden}
          />
        </Modal>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  startBtn: {
    height: "90%",
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    alignItems: "center",
  },
});
