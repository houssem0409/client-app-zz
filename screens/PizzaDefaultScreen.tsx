import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  View,
  Modal,
  Pressable,
  Animated,
  ScrollView,
  Image,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import DefaultPizzaList from "../components/card/DefaultPizzaList";
import ModalFavorite from "../components/modals/ModalFavorite";
import Pizza from "../utils/interfaces/Pizza";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import * as FileSystem from "expo-file-system";
import Constants from "expo-constants";

import Icon from "react-native-vector-icons/AntDesign";
import IconBasket from "react-native-vector-icons/SimpleLineIcons";

import ModalSwitch from "../components/modals/ModalSwitch";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import { getPizzaCatalogue } from "../services/Pizza.service";
import AppText from "../components/Buttons/AppText";
import AnimatedLottieView from "lottie-react-native";
import { checkIfActive, quantityInBasket } from "../utils";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { getSolde } from "../services/User.service";
import { LinearGradient } from "expo-linear-gradient";
import SvgDinner from "../assets/Dinner.svg";
import { initializeApp } from "firebase/app";
import SwipperTrack from "../components/SwipperTrack";
import { getOrderNotAssignedByLimit } from "../services/Order.service";
import { getAllIngredientsUrls } from "../services/Ingrediant.service";
import { forEach, isEqual } from "lodash";
import ExtraCatalogue from "../components/card/ExtraCatalogue";
import { getExtraCatalogue } from "../services/Extra.service";
import { API } from "../config/baseApi";
import socket from "../utils/socket/socket";
const firebaseConfig = {
  apiKey: "AIzaSyDkuuHHnjKSuIhTqZl9XM_4BQ9xZF-gTVE",

  authDomain: "pizzai-edbc9.firebaseapp.com",

  projectId: "pizzai-edbc9",

  storageBucket: "pizzai-edbc9.appspot.com",

  messagingSenderId: "383593695669",

  appId: "1:383593695669:web:1cd3e853a497b0145931fc",

  measurementId: "G-YRX2BBHVYP",
};

initializeApp(firebaseConfig);
export const PizzaDefaultScreen = (): React.ReactElement => {
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState<boolean>(false);
  const [myQuantity, setMyQuantity] = useState<number>(1);
  const [pizzaSize, setPizzaSize] = useState<string>("Medium");
  const [selectedPizza, setSelectedPizza] = useState<Pizza>();
  const [catalogue, setCatalogue] = useState<Pizza[]>([]);
  const { networkError, setNetworkError, setScreenRedirection, sellingType } =
    React.useContext(AppContext) as AppContextType;
  const navigation: any = React.useContext(NavigationContext);
  const [extraCatalogue, setExtraCatalogue] = useState([]);
  const [modalFavoriteHidden, setModalFavoriteHidden] =
    useState<boolean>(false);
  const [modalSwitch, setModalSwitch] = useState<boolean>(false);
  const [hideTextFavoris, setHideTextFavoris] = useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [animation, setAnimation] = useState<boolean>(false);
  const [catalogueType, setCatalogueType] = useState<string>("Pizzas");
  const [displayIncommingOrder, setDisplayIncommingOrder] =
    useState<boolean>(false);
  const [position] = useState(new Animated.Value(90));
  const [incommingOrders, setIncommingOrders] = useState([]);
  const [activeStore, setActiveStore] = useState<boolean>(false);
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

  /*************************************************** */

  const imageAnimation = useSelector(
    (state: Storage) => state.entities.animationImagesSlice.animationImages
  );

  const download = (yourImageArray) => {
    yourImageArray.forEach((imageObject) => {
      downloadAndStoreImage(imageObject);
    });
  };

  async function downloadAndStoreImage(imageUrlObject) {
    const { toppingName, urls } = imageUrlObject;

    const uris = await Promise.all(
      urls.map(async (url, index) => {
        try {
          const { uri } = await FileSystem.downloadAsync(
            url,
            FileSystem.documentDirectory +
              toppingName +
              url
                .substring(url.lastIndexOf("/") + 1, url.lastIndexOf(".png"))
                .slice(-3) +
              index
          );
          return uri;
        } catch (error) {
          console.error("Error downloading and storing image:", error);
          return null;
        }
      })
    );

    try {
      const existingImage = imageAnimation.find(
        (image) => image.toppingName === toppingName
      );

      if (Boolean(existingImage) && !isEqual(existingImage?.urls, urls)) {
        store.dispatch({
          type: "animationImagesSlice/updateAnimationImages",
          payload: {
            toppingName,
            uris,
            urls,
          },
        });
      } else {
        store.dispatch({
          type: "animationImagesSlice/setAnimationImages",
          payload: {
            toppingName,
            uris,
            urls,
          },
        });
      }
    } catch (error) {
      console.log("error redux store", error);
    }
  }
  /*************************************************/

  const ImagesAnimationDownload = () => {
    setLoading(true);

    getAllIngredientsUrls()
      .then((response) => {
        if (response?.status === 500) {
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
        if (response?.success) {
          setLoading(false);
          let imageAnimation = [];
          response?.content?.map((urisArray) => {
            let urlImages = { toppingName: urisArray.topping, urls: [] };
            if (urisArray.topping == "Moule") {
              urisArray?.urls.map((url) => {
                const urlImage = `${Constants.expoConfig?.extra?.SERVER_URL}/download${url}`;
                urlImages?.urls?.push(urlImage);
              });
            } else {
              urisArray?.urls.map((url) => {
                const urlImage = `${Constants.expoConfig?.extra?.SERVER_URL}/download${url}`;
                urlImages?.urls?.push(urlImage, urlImage, urlImage);
              });
            }
            imageAnimation.push(urlImages);
          });

          download(imageAnimation);
        }
      })
      .catch((error) => {
        setLoading(false);
        setShowError(true);
        setErrorMessage(error);
      });
  };

  /************************************************* */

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
  /********************************************************** */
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
  /*********************************************** */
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

  /****************************************** */

  const doGetIncommingOrders = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    getOrderNotAssignedByLimit(phoneNumber, 20, 1, token)
      .then((response) => {
        if (response.status == 500) {
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setShowError(true);
          setErrorMessage(response.message);
          return;
        }
        if (response.success) {
          setIncommingOrders(response.content.orders);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const doGetExtraCatalogue = () => {
    getExtraCatalogue()
      .then((response) => {
        if (response?.status === 500) {
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          return;
        }
        if (response?.success) {
          setExtraCatalogue(response?.content);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const extraState = useSelector(
    (state: Storage) => state.entities.basketSlice.extra
  );
  const extraStateInOrder = useSelector(
    (state: Storage) => state.entities.orderSlice.extra
  );
  const deleteExtra = (item: any) => {
    try {
      store.dispatch({
        type: "basketSlice/decreaseQuantityExtra",
        payload: { name: item?.name },
      });
    } catch (error) {
      console.log("error redux store", error);
    }
  };
  const doAddExtraToBasket = () => {
    try {
      store.dispatch({
        type: "orderSlice/setExtras",
        payload: { extras: extraState },
      });
      try {
        store.dispatch({
          type: "basketSlice/emptyExtras",
        });
        setCatalogueType("Pizzas");
        startAnimation();
      } catch (error) {
        console.log("error redux store", error);
      }
    } catch (error) {
      console.log("error redux store", error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      setCatalogueType("Pizzas");

      if (productsOrder.length > 0 || extraStateInOrder.length > 0) {
        setAnimation(true);
        setTimeout(() => {
          startAnimation();
        }, 0);
        setAnimation(false);
      } else {
        endAnimation();
      }
    }
  }, [isFocused, productsOrder, extraStateInOrder]);

  useEffect(() => {
    if (isFocused) {
      console.log("yess effect");

      ImagesAnimationDownload();
    } else {
      return;
    }
  }, [isFocused]);

  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  useEffect(() => {
    if (isFocused) {
      doReset();
      setMyQuantity(1);
      doGetPizzaCatalogue();
      doGetExtraCatalogue();
      if (Boolean(stateAccount)) {
        gettWalletSolde();
        doGetIncommingOrders();
      }
    }
  }, [isFocused, networkError]);

  const activeStores = useSelector(
    (state: Storage) => state.entities.activeStoresSlice.activeStores
  );

  const renderedJSX = useMemo(() => {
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
            <LinearGradient
              // Button Linear Gradient
              colors={
                checkIfActive(activeStores) &&
                stateAccount.toUpperCase() != "BLOCKED"
                  ? ["#FC8C8C", "#ffffff"]
                  : sellingType == "delivery"
                  ? ["#C6F4E9", "#ffffff"]
                  : ["#FEE3AC", "#ffffff"]
              }
              style={{ height: "17%" }}
            >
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
            </LinearGradient>

            <View
              testID="Pizza-default-list-test-id"
              style={[
                {
                  flex: 1,
                  justifyContent: "center",
                  width: "100%",
                  alignSelf: "center",
                },
              ]}
            >
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <View
                  style={{
                    width: "40%",
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                    alignItems: "center",
                  }}
                >
                  <AppText
                    fontSize={12}
                    fontWeight={catalogueType == "Pizzas" ? 800 : 600}
                    color={catalogueType == "Pizzas" ? "#000" : "#939393"}
                    style={{}}
                    onPress={() => setCatalogueType("Pizzas")}
                  >
                    Pizzas
                  </AppText>
                  <View
                    style={{
                      width: 1.5,
                      height: 20,
                      backgroundColor: "#E2E2E2",
                    }}
                  />
                  <AppText
                    fontSize={12}
                    fontWeight={catalogueType !== "Pizzas" ? 800 : 600}
                    color={catalogueType !== "Pizzas" ? "#000" : "#939393"}
                    style={{}}
                    onPress={() => setCatalogueType("Extra")}
                  >
                    Extra
                  </AppText>
                </View>
                <View
                  style={{
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    zIndex: 2,
                    width: "60%",
                    justifyContent: "flex-end",
                    alignContent: "flex-end",
                    alignSelf: "flex-start",
                    flexDirection: "row",
                    right: WINDOW_HEIGHT * 0.02,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ display: "flex", flexDirection: "row" }}>
                      <View
                        style={{
                          height: WINDOW_HEIGHT * 0.06,
                          width: WINDOW_HEIGHT * 0.06,
                          justifyContent: "center",
                          alignContent: "flex-end",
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
                    <View>
                      <View
                        style={{
                          height: WINDOW_HEIGHT * 0.06,
                          width: WINDOW_HEIGHT * 0.06,
                          justifyContent: "center",
                          alignContent: "flex-end",
                          alignSelf: "flex-end",
                          marginLeft: 10,
                        }}
                      >
                        {incommingOrders.length > 0 && Boolean(stateAccount) ? (
                          <View>
                            <View
                              style={{
                                height: 15,
                                width: 15,
                                backgroundColor: "#CC4242",
                                borderRadius: 500,
                                position: "absolute",
                                zIndex: 2,
                                right: 0,
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <AppText
                                fontSize={10}
                                fontWeight={600}
                                color="#fff"
                              >
                                {incommingOrders.length}
                              </AppText>
                            </View>
                            <Pressable
                              style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor: "#FEBF3F",
                                justifyContent: "center",
                                borderRadius: 40,
                                alignItems: "center",
                              }}
                              onPress={() => setDisplayIncommingOrder(true)}
                            >
                              <SvgDinner fill="#000" />
                            </Pressable>
                          </View>
                        ) : (
                          incommingOrders.length <= 0 &&
                          Boolean(stateAccount) && (
                            <Pressable
                              style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor: "#eeeeee",
                                justifyContent: "center",
                                borderRadius: 40,
                                alignItems: "center",
                              }}
                            >
                              <SvgDinner fill="#aaa" />
                            </Pressable>
                          )
                        )}
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              {catalogueType === "Pizzas" ? (
                <>
                  {loading ? (
                    <AnimatedLottieView
                      source={require("./.././assets/lottie-animations/preloader_art_pizza.json")}
                      autoPlay
                      loop
                      style={{
                        alignSelf: "center",
                        width: "100%",
                        height: "90%",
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
                </>
              ) : (
                <>
                  {loading ? (
                    <AnimatedLottieView
                      source={require("./.././assets/lottie-animations/preloader_art_pizza.json")}
                      autoPlay
                      loop
                      style={[
                        extraState.length > 0
                          ? { height: "90%" }
                          : { height: "90%" },
                        {
                          alignSelf: "center",
                          width: "100%",
                          justifyContent: "center",
                        },
                      ]}
                    />
                  ) : (
                    <View
                      style={[
                        extraState.length > 0
                          ? { height: "90%" }
                          : { height: "90%" },
                      ]}
                    >
                      <ExtraCatalogue
                        catalogue={extraCatalogue}
                        setModalHidden={setModalHidden}
                        setSelectedPizza={setSelectedPizza}
                        setHideTextFavoris={setHideTextFavoris}
                        startAnimation={startAnimation}
                        setCatalogueType={setCatalogueType}
                      />
                    </View>
                  )}
                </>
              )}
            </View>
            {displayIncommingOrder ? (
              <>
                <View
                  style={[
                    {
                      height: "35%",
                      width: "100%",
                      bottom:
                        catalogueType !== "Pizzas" && extraState.length <= 0
                          ? 43
                          : 0,
                    },
                  ]}
                >
                  <SwipperTrack
                    incommingOrders={incommingOrders}
                    setDisplayIncommingOrder={setDisplayIncommingOrder}
                    doGetIncommingOrders={doGetIncommingOrders}
                  />
                </View>
              </>
            ) : null}
          </View>
        </View>
        <Pressable
          style={{ width: "100%" }}
          testID="Pizza-default-modal-test-id"
        >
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
        {catalogueType == "Pizzas" ? (
          <Animated.View
            style={[
              productsOrder.length > 0 || extraStateInOrder.length > 0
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
                <AppText color="#000">Voir le panier</AppText>
                <AppText
                  color="#000"
                  fontSize={14}
                  fontWeight={400}
                >{`(${quantityInBasket(
                  productsOrder,
                  extraStateInOrder
                )} produits)`}</AppText>
              </Pressable>
            </View>
            <Pressable
              style={{
                height: "100%",
                width: "10%",
                position: "absolute",
                zIndex: 2,
                right: 0,
                top: 0,
                justifyContent: "flex-start",
              }}
              onPress={() => navigation.navigate("RootTabPanierCycleHome")}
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
            </Pressable>
          </Animated.View>
        ) : (
          <>
            {extraState.length > 0 ? (
              <LinearGradient
                colors={["#FEBF3F", "#FFF1D3"]}
                start={{ x: 1, y: 1 }}
                end={{ x: 0, y: 1 }}
                style={[
                  { width: "100%" },
                  extraState.length > 0
                    ? {
                        height: WINDOW_HEIGHT * 0.187,
                      }
                    : {
                        height: WINDOW_HEIGHT * 0.075,
                      },
                ]}
              >
                <View
                  style={{
                    height: "100%",
                    width: "100%",
                    flexDirection: "row",
                  }}
                >
                  <View
                    style={{
                      width: "65%",
                      height: "100%",
                      paddingHorizontal: 10,
                    }}
                  >
                    <ScrollView
                      horizontal={true}
                      style={{
                        height: "100%",
                        flexDirection: "row",
                        paddingVertical: 3,
                      }}
                    >
                      {extraState?.length > 0
                        ? extraState?.map((ext, index) => {
                            return Array.from(
                              { length: ext?.quantity },
                              (_, i) => (
                                <View
                                  key={i}
                                  style={{
                                    height: WINDOW_HEIGHT * 0.12,
                                    justifyContent: "center",
                                    alignItems: "center",
                                    paddingHorizontal: 15,
                                  }}
                                >
                                  <View
                                    style={{
                                      height: WINDOW_HEIGHT * 0.078,
                                      width: WINDOW_HEIGHT * 0.078,
                                      backgroundColor: "#fff",
                                      borderRadius: 500,
                                      marginRight: 5,
                                      justifyContent: "center",
                                      alignItems: "center",
                                    }}
                                  ></View>
                                  <Pressable
                                    style={{
                                      height: 18,
                                      minWidth: 18,
                                      paddingHorizontal: 5,
                                      backgroundColor: "#CC4242",
                                      position: "absolute",
                                      borderRadius: 500,
                                      right: 8,
                                      top: "5%",
                                      justifyContent: "center",
                                      alignItems: "center",
                                    }}
                                    onPress={() => deleteExtra(ext)}
                                  >
                                    <Icon
                                      name="close"
                                      size={10}
                                      color="#000"
                                      style={{ fontWeight: "800" }}
                                    />
                                  </Pressable>

                                  <Image
                                    style={{
                                      position: "absolute",
                                      top: 0,
                                      height: 60,
                                      width: "80%",
                                      resizeMode: "contain",
                                    }}
                                    source={{
                                      uri: `${API}/extraPhoto?extra=${ext?.name}`,
                                    }}
                                  />
                                </View>
                              )
                            );
                          })
                        : null}
                    </ScrollView>
                  </View>
                  <View
                    style={{
                      width: "35%",
                      height: "100%",
                      paddingTop: 20,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        paddingHorizontal: 5,
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View
                        style={{
                          height: "100%",
                          width: 1.5,
                          backgroundColor: "#EFB43F",
                        }}
                      />
                      <Pressable
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-evenly",
                        }}
                        onPress={() => doAddExtraToBasket()}
                      >
                        <IconBasket
                          name="basket"
                          size={24}
                          style={{ marginRight: 5 }}
                        />
                        <AppText>Ajouter au panier</AppText>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            ) : (
              <></>
            )}
          </>
        )}
      </View>
    );
  }, [modalhidden, modalFavoriteHidden, selectedPizza]);

  return renderedJSX;
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "90%",
    backgroundColor: "white",
    width: "100%",
  },
  header: {
    height: "48%",
  },
  head: {
    height: "52%",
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
