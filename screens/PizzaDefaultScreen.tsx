import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Modal,
  Pressable,
  Text,
  Animated,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import DefaultPizzaList from "../components/card/DefaultPizzaList";
import ModalFavorite from "../components/modals/ModalFavorite";
import Pizza from "../utils/interfaces/Pizza";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import Icon from "react-native-vector-icons/AntDesign";
import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import Spinner from "react-native-loading-spinner-overlay/lib";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import { getPizzaCatalogue } from "../services/Pizza.service";
import { log } from "react-native-reanimated";
import AppText from "../components/Buttons/AppText";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import AnimatedLottieView from "lottie-react-native";
import { quantityInBasket } from "../utils";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { useRoute } from "@react-navigation/native";

export const PizzaDefaultScreen = (): React.ReactElement => {
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [myQuantity, setMyQuantity] = useState(1);
  const [pizzaSize, setPizzaSize] = useState<string>("Medium");
  const [selectedPizza, setSelectedPizza] = useState<Pizza>();
  const [catalogue, setCatalogue] = useState<Pizza[]>([]);
  const {
    sellingType,
    networkError,
    setNetworkError,
    screenRedirection,
    setScreenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);

  const [modalFavoriteHidden, setModalFavoriteHidden] =
    useState<boolean>(false);
  const [modalSwitch, setModalSwitch] = useState<boolean>(false);
  const [hideTextFavoris, setHideTextFavoris] = useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [animation, setAnimation] = useState(false);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const route = useRoute();
  const currentScreen = route.name;

  const [position] = useState(new Animated.Value(90));

  const moveViewToTop = () => {
    Animated.timing(position, {
      toValue: 0, // change this value to adjust the distance from bottom to top
      duration: 1000, // change this value to adjust the duration of the animation
      useNativeDriver: true,
    }).start();
  };
  const moveViewToBottom = () => {
    Animated.timing(position, {
      toValue: 90, // change this value to adjust the distance from bottom to top
      duration: 250, // change this value to adjust the duration of the animation
      useNativeDriver: true,
    }).start();
  };
  const startAnimation = () => {
    setAnimation(true);
    moveViewToTop();
    setTimeout(() => {
      setAnimation(false);
    }, 0);
  };
  const endAnimation = () => {
    setAnimation(true);
    moveViewToBottom();
    setTimeout(() => {
      setAnimation(false);
    }, 625);
  };
  // console.log("navigation ====>" ,navigation);

  const doGetPizzaCatalogue = () => {
    setLoading(true);
    getPizzaCatalogue()
      .then((response) => {
        if (!response?.success && response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          setLoading(false);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);

          return;
        }
        if (response.success) {
          const targetElement = "PZZ_Start";
          const index = response.content.pizzas.findIndex(
            (item) => item.name === targetElement
          );

          if (index > -1) {
            const [removed] = response.content.pizzas.splice(index, 1);
            response.content.pizzas.unshift(removed);
          }
          setCatalogue(response.content.pizzas);
          setLoading(false);
        } else {
          setShowError(true);
          setErrorMessage(response.message);
          setLoading(false);
        }
      })
      .catch((error) => {
        setShowError(true);
        setErrorMessage(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const gettWalletSolde = async () => {
    const publicKey = await getFromSecureStorage("publicKey");
    const token = await getFromSecureStorage("token");
    getSolde({ publicKey: publicKey }, token)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("Home");
          setNetworkError(true);
          return;
        }
        if (response.success) {
          const sold = response.content.sold;

          try {
            store.dispatch({
              type: "walletSlice/setSolde",
              payload: sold,
            });
          } catch (error) {
            console.log("errorrrr --------------", error);
          }
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const isFocused = useIsFocused();

  const store = useStore() as Store;

  const dosetMyQuantity = (quantity: number) => {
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

  const doReset = () => {
    if (isFocused == true) {
      resetStore();
    }
  };
  const productsOrder = useSelector(
    (state: Storage) => state.entities.orderSlice.product
  );

  useEffect(() => {
    if (productsOrder.length > 0) {
      setAnimation(true);
      setTimeout(() => {
        startAnimation();
      }, 0);
      setAnimation(false);
    } else {
      endAnimation();
    }

    // return () => moveViewToBottom();
  }, [isFocused, productsOrder]);
  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  useEffect(() => {
    doReset();
    setMyQuantity(1);
    doGetPizzaCatalogue();
    if(Boolean(stateAccount)){

      gettWalletSolde();
    }
  }, [isFocused, networkError]);

  return (
    <View style={{ flex: 1 }}>
      <View
        testID="Pizza-default-screen-container-test-id"
        style={[styles.container]}
      >
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <View style={{ height: "100%", width: "100%" }}>
          <View testID="Pizza-default-header-test-id" style={styles.header}>
            <HomeHeader
              showTotal={false}
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>
          <View testID="Pizza-default-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>

          <View
            testID="Pizza-default-list-test-id"
            style={[
              // productsOrder.length <= 0 && { paddingBottom: 60 },
              {
                flex: 1,
                justifyContent: "center",
                width: "100%",
                alignSelf: "center",
              },
            ]}
          >
            {!hideTextFavoris ? (
              <Pressable
                style={{
                  height: WINDOW_HEIGHT * 0.06,

                  position: "absolute",
                  zIndex: 2,
                  justifyContent: "flex-start",
                  alignContent: "flex-end",
                  alignSelf: "flex-start",
                  paddingHorizontal: 25,
                  right: WINDOW_HEIGHT * 0.02,
                  top: 10,
                }}
                onPress={() => setModalFavoriteHidden(true)}
              >
                <View
                  style={{
                    height: "100%",
                    backgroundColor: "#FFF5E1",
                    justifyContent: "center",
                    alignSelf: "center",
                    borderBottomLeftRadius: 40,
                    borderTopLeftRadius: 40,
                    paddingLeft: 10,
                    paddingRight: 10 + WINDOW_HEIGHT * 0.02,
                    alignItems: "center",
                  }}
                >
                  <AppText fontSize={14} fontWeight={300}>
                    Favoris
                  </AppText>
                </View>
              </Pressable>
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
                right: 5,
                top: 10,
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
            {loading ? (
              <AnimatedLottieView
                source={require("./.././assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  width: "100%",
                  height: "50%",
                  justifyContent: "center",
                }}
              />
            ) : (
              <DefaultPizzaList
                catalogue={catalogue}
                setModalHidden={setModalHidden}
                setSelectedPizza={setSelectedPizza}
                setHideTextFavoris={setHideTextFavoris}
              />
            )}
          </View>
        </View>
      </View>
      <Pressable style={{ width: "100%" }} testID="Pizza-default-modal-test-id">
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
      </Pressable>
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
      {/* <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
      </View> */}
      {/* {productsOrder.length > 0 ? ( */}
      <Animated.View
        style={[
          productsOrder.length > 0
            ? {
                height: WINDOW_HEIGHT * 0.17,
              }
            : {
                height: WINDOW_HEIGHT * 0.075,
              },
          {
            zIndex: 3,
            width: "100%",
            bottom: 0,
            transform: [{ translateY: position }],
          },
        ]}
      >
        <View
          style={{
            height: "100%",
            width: "100%",
            backgroundColor: "#FEBF3F",
            position: "absolute",
            bottom: 0,
            zIndex: 1,
          }}
        >
          <Pressable
            style={{ marginTop: 10, marginLeft: 10 }}
            onPress={() => navigation.navigate("RootTabPanierCycleHome")}
          >
            <AppText>Voir le panier</AppText>
            <AppText>{`(${quantityInBasket(productsOrder)} produit)`}</AppText>
          </Pressable>
        </View>
        <View
          style={{
            height: "100%",
            width: "10%",
            position: "absolute",
            zIndex: 2,
            right: 0,
            top: 0,
            justifyContent: "flex-start",
          }}
        >
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/pickup-order")}
            autoPlay
            loop
            style={{
              alignSelf: "center",
              width: "100%",
              height: "100%",
              right: 0,
              top: -26,
            }}
          />
        </View>
      </Animated.View>
      {/* ) : (
        <></>
      )} */}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "90%",
    backgroundColor: "white",
    width: "100%",
  },
  header: {
    height: "8%",
  },
  head: {
    height: "9%",
  },
  spinnerTextStyle: {
    color: "#FFF",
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
