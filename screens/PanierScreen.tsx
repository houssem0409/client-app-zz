import React, { useEffect, useState } from "react";
import { StyleSheet, View, Modal } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import AppText from "../components/Buttons/AppText";
import { addOrder, checkFirstOrder } from "../services/Order.service";
import { useIsFocused } from "@react-navigation/native";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import {
  deliveryFeesCalculateCustom,
  getAddressFromApi,
  getLocation,
  getTheNearestStore,
  getTheNearestStoreFix,
  totalPrice,
  totalPriceInBasket,
  totalPricePickup,
} from "../utils";

import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import ModalSwitch from "../components/modals/ModalSwitch";
import ModalNotification from "../components/modals/ModalNotification";
import Icon from "react-native-vector-icons/AntDesign";

import PanierHeader from "../components/headers/PanierHeader";
import ModalPayementPermission from "../components/modals/ModalPayementPermission";
import ModalHorsZone from "../components/modals/ModalHorsZone";
import ModalViderBasket from "../components/modals/ModalViderBasket";
import AnimatedLottieView from "lottie-react-native";
import FullBasket from "../components/FullBasket";
import EmptyBasket from "../components/EmptyBasket";
import BlockedBasket from "../components/BlockedBasket";
import ModalInfo from "../components/modals/ModalInfo";
import StoreClosedInfo from "../components/modals/StoreClosedInfo";
import LottieView from "lottie-react-native";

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
interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}

export const PanierScreen = ({ navigation }: any): React.ReactElement => {
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modePayement, setModePayement] = useState<boolean>(false);
  const [successTransfer, setSuccessTransfer] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [distanceToStore, setDistanceToStore] = useState(0);
  const [isFirstOrder, setIsFirstOrder] = useState(true);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  // Geocoder.init("AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4");
  const store = useStore() as Store;
  const {
    sellingType,
    setNetworkError,
    setScreenRedirection,
    modalSwitch,
    setModalSwitch,
    setIsBackground,
    statusPermission
  } = React.useContext(AppContext) as AppContextType;
  const [emptyBasketModal, setEmptyBasketModal] = useState(false);
  const [payementSuccess, setPayementSuccess] = useState<boolean>(false);
  const [selectedAddress, setSelectedAddress] = useState<any>();
  const [validPayement, setValidPayement] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errorState, setErrorState] = useState<boolean>(false);
  const [shortestLoaction, setShortestLoaction] = useState<any>();
  const [loadingPayement, setLoadingPayement] = useState(false);
  const [errorZone, setErrorZone] = useState<boolean>(false);
  const [showModalInfo, setShowModalInfo] = useState(false);

  const stateProducts = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const currentStore = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store
  );
  const stateLocation = useSelector(
    (state: Storage) => state?.entities?.locationSlice
  );
  console.log("state loc =======<" , stateLocation );
  

  const currentLocation = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  console.log("current ======>" , currentLocation);
  

  let currentAddressLatitude = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address?.latitude
  );
  let currentAddressLongtitude = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address?.longtitude
  );

  const sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );

  const extraStateSelector = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  const status = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  const doCheckFistOrder = async () => {
    const phoneNumber = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");
    setLoading(true);
    checkFirstOrder(token, phoneNumber)
      .then((response) => {
        setLoading(false);

        if (response.status == 500) {
          setScreenRedirection("RootPanierCycle");
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          return;
        }
        if (response.success) {
          setIsFirstOrder(response?.content?.firstTime);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  const isFocused = useIsFocused();

  const getAddressFromCoords = (latitude: number, longitude: number) => {
    return getAddressFromApi(latitude, longitude).then((response: any) => {
      setSelectedAddress({
        name: response?.results?.[0]?.formatted_address.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
        isSelected: true,
      });
      return response?.results?.[0]?.formatted_address.substring(1, 45);
    });
  };

  const doGetLocation = () => {
    getLocation(setIsBackground).then((res) => {
      if (Boolean(res)) {
        const nameAddress = getAddressFromCoords(
          res?.coords?.latitude,
          res?.coords?.longitude
        );
        try {
          store.dispatch({
            type: "locationSlice/setLocation",
            payload: {
              latitude: res?.coords?.latitude,
              longtitude: res?.coords?.longitude,
              name: nameAddress,
            },
          });
        } catch (error) {
          console.log("error redux store", error);
        }
      }
    });
  };

  const statusUser = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  const stores: any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.activeStores]; // Creates a new array
  });
  const doGetShortLocaction = () => {
    setLoading(true);

    getTheNearestStoreFix(stores, addressStore, stateLocation)
      .then((response) => {
        setLoading(false);
        if (sellingType == "delivery") {
          setDistanceToStore(response?.shortestDistance);
          setShortestLoaction(response?.closestLocation);
        }
      })
      .catch((error) => {
        setNetworkError(true);
        setLoading(false);
        console.log(error);
      });
  };
  useEffect(() => {
    if (isFocused) {
      if (Boolean(statusUser) && sellingType == "delivery") {
        doGetShortLocaction();
      }
    }
    return () => {
      setTimeout(() => {
        setPayementSuccess(false);
      }, 2000);
    };
  }, [currentAddressLongtitude, currentAddressLatitude, isFocused]);

  const viderPanierAction = () => {
    setEmptyBasketModal(true);
  };
  console.log("shortest =======>" , shortestLoaction);
  

  const payer = () => {
    doGetLocation();
    if (stateProducts?.length <= 0) {
      setShowModalInfo(true);
      return;
    }
    if (!Boolean(statusUser)) {
      navigation.navigate("Login");
    } else {
      if (sellingType == "delivery") {
        if (
          !Boolean(addressStore?.name) &&
          !Boolean(currentLocation?.name && stateLocation != "granted")
        ) {
          return;
        }
        if (!modePayement) {
          if (Number(totalPricePickup(stateProducts)) >= sold.toFixed(3)) {
            setModePayement(true);
            return;
          } else {
            setValidPayement(true);
          }
        } else {
          addOrderWithOutWallet();
        }
      } else {
        if (!modePayement) {
          if (Number(totalPricePickup(stateProducts)) > sold.toFixed(3)) {
            return;
          } else {
            setValidPayement(true);
          }
        } else {
          setModePayement(false);
        }
      }
    }
  };

  const addOrderWithOutWallet = async () => {
    console.log(
      "shortestLoaction?.store?.deliveryFees",
      shortestLoaction?.store?.deliveryFees
    );
    console.log("distance", distanceToStore);

    if (
      deliveryFeesCalculateCustom(
        distanceToStore,
        shortestLoaction?.store?.deliveryFees
      ).outOfZone &&
      sellingType == "delivery"
    ) {
      setErrorZone(true);
      return;
    }

    const token = await getFromSecureStorage("token");
    const phone = await getFromSecureStorage("phoneNumber");
    setLoadingPayement(true);

    addOrder(
      {
        order: {
          Client: {
            FullName: Boolean(profileInfo?.FullName)
              ? profileInfo?.FullName
              : "client",
            phoneNumber: phone,
            address: {
              name: Boolean(addressStore?.name)
                ? addressStore?.name
                : stateLocation == "granted"
                ? currentLocation?.name
                : selectedAddress?.name,
              latitude: Boolean(addressStore?.name)
                ? addressStore?.latitude
                : statusPermission == "granted"
                ? currentLocation?.latitude
                : selectedAddress?.latitude,
              longtitude: Boolean(addressStore?.longtitude)
                ? addressStore?.longtitude
                : statusPermission == "granted"
                ? currentLocation?.longtitude
                : selectedAddress?.longtitude,
            },
          },
          Store: {
            name:
              sellingType == "delivery"
                ? shortestLoaction?.store?.phoneNumber
                : currentStore?.store?.name,
            phoneNumber:
              sellingType == "delivery"
                ? shortestLoaction?.store?.phoneNumber
                : currentStore?.store?.phoneNumber,
          },
          OrderType: sellingType,
          deliveryFees:
            sellingType == "delivery" && !isFirstOrder
              ? deliveryFeesCalculateCustom(
                  distanceToStore,
                  shortestLoaction?.store?.deliveryFees
                ).fees
              : 0,
          totalCost:
            sellingType == "delivery" && !isFirstOrder
              ? totalPriceInBasket(
                  stateProducts,
                  extraStateSelector,
                  distanceToStore
                )
              : totalPriceInBasket(stateProducts, extraStateSelector),
          Status: "NOTASSIGNED",
          isPaid: false,
        },

        orderLine: {
          product: stateProducts,
          extras: Boolean(extraStateSelector) ? extraStateSelector : [],
        },
      },
      token
    )
      .then((response) => {
        setLoadingPayement(false);

        if (!response?.success && response.status == 500) {
          setScreenRedirection("RootPanierCycle");
          setNetworkError(true);
          return;
        }
        if (!response?.success) {
          setErrorState(true);
          setErrorMessage(response?.message);
          return;
        }

        if (response?.success) {
          const order = response?.content;

          setPayementSuccess(true);

          try {
            store.dispatch({
              type: "invoiceSlice/setInvoice",
              payload: { order },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
          try {
            store.dispatch({
              type: "orderSlice/delete",
              payload: { selectedPiza: {} },
            });
          } catch (error) {
            console.log("errorrrr ------------------------------------", error);
          }
          setValidPayement(false);
          setTimeout(() => {
            navigation.navigate("Commandes", {
              screen: "AcceptedScreen",
              params: { fromWhere: "Panier" },
            });
          }, 2000);
        }
      })
      .catch((error) => {
        setLoadingPayement(false);

        console.log(error);
      });
  };

  useEffect(() => {
    if (sellingType == "delivery") {
      if (!modePayement) {
        if (totalPrice(stateProducts, distanceToStore) >= sold.toFixed(3)) {
          setModePayement(true);
          return;
        }
      } else {
        return;
      }
    } else {
      if (!modePayement) {
        if (totalPricePickup(stateProducts) > sold) {
          return;
        }
      } else {
        setModePayement(false);
      }
    }
  }, [
    isFocused,
    totalPricePickup(stateProducts),
    totalPrice(stateProducts, distanceToStore),
  ]);

  useEffect(() => {
    isFocused ? doCheckFistOrder() : null;
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      setValidPayement(false);
      setEmptyBasketModal(false);
      setLoadingPayement(false);
      setLoading(false);
    }
  }, [isFocused]);

  return (
    <>
      {loading ? (
        <View
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <LottieView
            source={require("./../assets/panier.json")}
            autoPlay
            loop
            style={{ alignSelf: "center", height: "50%", width: "50%" }}
          />
        </View>
      ) : (
        <View style={styles.hightContent}>
          {payementSuccess ? (
            <View
              testID="ValidPayement-container-test-id"
              style={styles.passedOrderContainer}
            >
              <Icon
                name="checkcircle"
                size={68}
                color={themeColors.validPayement}
              />
              {modePayement ? (
                <AppText fontSize={18} fontWeight={600}>
                  Order Placed successfuly
                </AppText>
              ) : (
                <AppText fontSize={18} fontWeight={600}>
                  Payement effectué avec succès
                </AppText>
              )}
            </View>
          ) : (
            <View style={styles.content}>
              <View
                testID="PanierScreen-container-test-id"
                style={styles.container}
              >
                {successTransfer ? (
                  <ModalNotification
                    message={successMessage}
                    title="success"
                    setShowSuccess={setSuccessTransfer}
                  />
                ) : null}

                <View testID="panier-header-test-id" style={styles.header}>
                  <PanierHeader title="Panier" />
                </View>

                {!loading ? (
                  status.toUpperCase() == "VALID" ||
                  status.toUpperCase() == "" ? (
                    stateProducts?.length > 0 ||
                    extraStateSelector?.length > 0 ? (
                      <FullBasket
                        viderPanierAction={viderPanierAction}
                        selectedAddress={selectedAddress}
                        distanceToStore={distanceToStore}
                        loadingPayement={loadingPayement}
                        setModelHiddenAddress={setModelHiddenAddress}
                        setModePayement={setModePayement}
                        modePayement={modePayement}
                        setModalSwitch={setModalSwitch}
                        doGetLocation={doGetLocation}
                        payer={payer}
                        navigation={navigation}
                        shortestLocation={shortestLoaction}
                        isFirstOrder={isFirstOrder}
                      />
                    ) : (
                      <EmptyBasket navigation={navigation} />
                    )
                  ) : status.toUpperCase() == "BLOCKED" ? (
                    <BlockedBasket />
                  ) : (
                    <EmptyBasket navigation={navigation} />
                  )
                ) : (
                  <>
                    <AnimatedLottieView
                      source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                      autoPlay
                      loop
                      style={styles.animationLoading}
                    />
                  </>
                )}
              </View>

              <View testID="Pizza-order-screen-modal-switch-test-id">
                <Modal
                  visible={modalSwitch}
                  transparent={true}
                  animationType="fade"
                  testID="ModalPicker"
                >
                  <ModalSwitch setModalSwitch={setModalSwitch} />
                </Modal>
              </View>
              <View testID="Pizza-order-screen-modal-switch-test-id">
                <Modal
                  visible={errorZone}
                  transparent={true}
                  animationType="fade"
                  testID="ModalPicker"
                >
                  <ModalHorsZone
                    title="Attention"
                    message="votre position est hors la zone de livraison"
                    setShowModal={setErrorZone}
                  />
                </Modal>
              </View>

              <View testID="Pizza-order-screen-modal-switch-test-id">
                <Modal
                  visible={validPayement}
                  transparent={true}
                  animationType="fade"
                  testID="ModalPicker"
                >
                  <ModalPayementPermission
                    setValidation={setValidPayement}
                    profileInfo={profileInfo}
                    shortestLoaction={shortestLoaction}
                    currentStore={currentStore}
                    distanceToStore={distanceToStore}
                    selectedAddress={selectedAddress}
                    setErrorZone={setErrorZone}
                    setPayementSuccess={setPayementSuccess}
                    setErrorState={setErrorState}
                    setErrorMessage={setErrorMessage}
                    isFirstOrder={isFirstOrder}
                  />
                </Modal>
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
                  />
                </Modal>
              </View>
              <View testID="Pizza-order-screen-modal-switch-test-id">
                <Modal
                  visible={emptyBasketModal}
                  transparent={true}
                  animationType="fade"
                >
                  <ModalViderBasket setModalSwitch={setEmptyBasketModal} />
                </Modal>
              </View>
            </View>
          )}
          <Modal
            visible={showModalInfo}
            transparent={true}
            animationType="fade"
          >
            <ModalInfo
              setShowModal={setShowModalInfo}
              message={"Vous ne pouvez pas passer une commande sans pizza !"}
            />
          </Modal>
          <Modal visible={errorState} transparent={true} animationType="fade">
            <StoreClosedInfo close={setErrorState} message={errorMessage} />
          </Modal>
        </View>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    height: "90%",
    width: "100%",
  },

  header: {
    height: "12%",
    marginBottom: 20,
  },
  hightContent: {
    flex: 1,
    backgroundColor: "white",
  },
  content: {
    flex: 1,
    backgroundColor: "white",
  },
  passedOrderContainer: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  animationLoading: {
    alignSelf: "center",
    width: "45%",
    justifyContent: "center",
    marginTop: "25%",
    height: "40%",
  },
});
