import React, { useEffect, useState } from "react";
import { StyleSheet, View, Modal, Pressable, Text } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import DefaultPizzaList from "../components/card/DefaultPizzaList";
import { getPizzaCatalogue } from "../services/User.service";
import ModalFavorite from "../components/modals/ModalFavorite";
import Pizza from "../utils/interfaces/Pizza";
import { useIsFocused } from "@react-navigation/native";
import { useStore } from "react-redux";
import { Store } from "redux";
import Icon from "react-native-vector-icons/AntDesign";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
export const PizzaDefaultScreen = () => {
  const [state, setState] = useState("size");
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
  const [modalSwitch, setModalSwitch] = useState(false);
  const [hideTextFavoris, setHideTextFavoris] = useState(false);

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

  const dosetMyQuantity = (quantity: any) => {
    setMyQuantity(quantity);
  };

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
    setMyQuantity(1);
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
            <HomeHeader showTotal={false} />
          </View>
          <View testID="Pizza-default-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>

          <View
            testID="Pizza-default-list-test-id"
            style={{
              height: "90%",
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
              setHideTextFavoris={setHideTextFavoris}
            />
            {!hideTextFavoris ? (
              <View
                style={{
                  height: WINDOW_HEIGHT * 0.06,
                  width: "35%",
                  position: "absolute",
                  zIndex: 2,
                  justifyContent: "center",
                  alignContent: "flex-end",
                  alignSelf: "flex-end",
                  marginRight: 10,
                  bottom: 120,
                  right: 5,
                }}
              >
                <View
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#FFF5E1",
                    justifyContent: "center",
                    borderRadius: 40,
                    alignItems: "flex-start",
                    paddingLeft: 10,
                  }}
                >
                  <Text>Favoris</Text>
                </View>
              </View>
            ) : (
              <></>
            )}

            <View
              style={{
                height: WINDOW_HEIGHT * 0.06,
                width: WINDOW_HEIGHT * 0.06,
                position: "absolute",
                zIndex: 3,
                justifyContent: "center",
                alignContent: "flex-end",
                alignSelf: "flex-end",
                marginRight: 10,
                bottom: 120,
                right: 5,
              }}
            >
              <Pressable
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#FEBF3F",
                  justifyContent: "center",
                  borderRadius: 40,
                  alignItems: "center",
                }}
                onPress={() => setModalFavoriteHidden(true)}
              >
                <Icon name="star" size={22} color="white" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
      <View style={{ width: "100%" }} testID="Pizza-default-modal-test-id">
        <DefaultPizzaCommande
          setModalHidden={setModalHidden}
          modalhidden={modalhidden}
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
          <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
        </Modal>
      </View>
      <View testID="Pizza-topping-favorite-modal-test-id">
        <Modal
          visible={modalFavoriteHidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalFavorite setModelHiddenAddress={setModalFavoriteHidden} />
        </Modal>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal visible={modalSwitch} transparent={true} animationType="fade">
          <ModalSwitch setModalSwitch={setModalSwitch} />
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
