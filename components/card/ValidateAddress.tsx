import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Modal } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import LocationPin from "react-native-vector-icons/MaterialIcons";

import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";

import { useStore } from "react-redux";
import { Store } from "redux";
import ModalChooseStore from "../modals/ModalChooseStore";
import { getAddressFromApi, getLocation } from "../../utils";
import ToggleMode from "../ToggleOrderMode/ToggleMode";

interface props {
  setModelHiddenAddress: (args: boolean) => void;
  setModalSwitch: (args: boolean) => void;
}

interface address {
  name: string;
  isSelected: boolean;
  latitude: number;
  longtitude: number;
  id?: string;
}

const ValidateAddress = ({ setModelHiddenAddress, setModalSwitch }: props) => {
  const store = useStore() as Store;
  const navigation: any = React.useContext(NavigationContext);
  const { sellingType, setNetworkError, setScreenRedirection } =
    React.useContext(AppContext) as AppContextType;
  const [showModalInfo, setShowModalInfo] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<address>();
  const [inBasketChoose, setInBasketChoose] = useState<any>(false);

  function isObjEmpty(obj) {
    return Object.keys(obj).length === 0;
  }

  const location = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const storelist = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store
  );
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

  const getAddressFromCoords = (latitude: number, longitude: number) => {
    return getAddressFromApi(latitude, longitude).then((response: any) => {
      setSelectedAddress({
        name: response?.results?.[0]?.formatted_address?.substring(1, 45),
        latitude: latitude,
        longtitude: longitude,
        isSelected: true,
      });
      return response?.results?.[0]?.formatted_address?.substring(1, 45);
    });
  };
  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getProfileInfo(phone, token)
      .then((response) => {
        if (response.status == 500) {
          setScreenRedirection("RootPanierCycle");
          setNetworkError(true);
          return;
        }
        if (response.success) {
          if (response.content.client.adresses) {
            const selected = response.content.client.adresses?.find(
              (addrs: address) => addrs.isSelected == true
            );
            try {
              store.dispatch({
                type: "addressSlice/setAddress",
                payload: {
                  selected,
                },
              });
            } catch (error) {
              console.log("error redux store ----------", error);
            }
          } else if (location.latitude !== "" && location.longitude !== "") {
            getAddressFromApi(location.latitude, location.longtitude);
          }
        }
      })
      .catch((error) => {
        console.log("error ------------", error);
      })
      .finally(() => {
        doGetLocation();
      });
  };

  const doGetLocation = () => {
    getLocation().then((res) => {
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
          console.log("error redux store ----------", error);
        }
      }
    });
  };

  const localisationPress = () => {
    if (sellingType == "delivery") {
      setModelHiddenAddress(true);
    } else {
      setShowModalInfo(true);
    }
  };
  const isFocused = useIsFocused();
  const orderState = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const storeSelected = useSelector(
    (state: Storage) => state?.entities?.storeSlice?.store?.publicKey
  );
  useEffect(() => {
    if (isFocused) {
      if (Boolean(stateStatus)) {
        doGetProfileInfo();
        doGetLocation();
      }
    }
  }, [isFocused]);

  return (
    <View>
      <View>
        {Boolean(stateStatus) ? (
          <View>
            {Boolean(addressStore?.name) || Boolean(selectedAddress?.name) ? (
              <View testID="toggleWrapper-test-id" style={[styles.validCase]}>
                <View style={styles.wrapper}>
                  {sellingType == "delivery" ? (
                    <Pressable style={styles.pressableContainer}>
                      {Boolean(addressStore?.name) ? (
                        <View style={styles.pressableContent}>
                          <View style={styles.switchContainer}>
                            <ToggleMode
                              orderState={orderState}
                              storeSelected={storeSelected}
                              setModalSwitch={setModalSwitch}
                              setChooseStore={setShowModalInfo}
                              inBasket={true}
                              inBasketChoose={inBasketChoose}
                              setInBasketChoose={setInBasketChoose}
                            />
                            <AppText
                              fontSize={14}
                              fontWeight={600}
                              style={{ textAlign: "left", marginLeft: 10 }}
                              color={themeColors.whiteColor}
                            >
                              Delivery
                            </AppText>
                          </View>
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={{ textAlign: "left", lineHeight: 18 }}
                            numberOfLines={1}
                            color={themeColors.whiteColor}
                          >
                            {addressStore?.name}
                          </AppText>
                        </View>
                      ) : (
                        <View style={styles.pressableContent}>
                          <View style={styles.switchContainer}>
                            <ToggleMode
                              orderState={orderState}
                              storeSelected={storeSelected}
                              setModalSwitch={setModalSwitch}
                              setChooseStore={setShowModalInfo}
                              inBasket={true}
                              inBasketChoose={inBasketChoose}
                              setInBasketChoose={setInBasketChoose}
                            />
                            <AppText
                              fontSize={14}
                              fontWeight={600}
                              style={{ textAlign: "left", marginLeft: 10 }}
                              color={themeColors.whiteColor}
                            >
                              Delivery
                            </AppText>
                          </View>
                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={{ textAlign: "left", lineHeight: 18 }}
                            numberOfLines={1}
                            color={themeColors.whiteColor}
                          >
                            {selectedAddress?.name}
                          </AppText>
                        </View>
                      )}
                      <Pressable
                        style={styles.pressableLocation}
                        onPress={() => localisationPress()}
                      >
                        <LocationPin
                          name="location-pin"
                          size={22}
                          color="#CC4242"
                        />
                      </Pressable>
                    </Pressable>
                  ) : (
                    <Pressable style={styles.pressableContainer}>
                      {!isObjEmpty(storelist) ? (
                        <View style={styles.pressableContent}>
                          <View style={styles.switchContainer}>
                            <ToggleMode
                              orderState={orderState}
                              storeSelected={storeSelected}
                              setModalSwitch={setModalSwitch}
                              setChooseStore={setShowModalInfo}
                              inBasket={true}
                              inBasketChoose={inBasketChoose}
                              setInBasketChoose={setInBasketChoose}
                            />
                            <AppText
                              fontSize={14}
                              fontWeight={600}
                              style={{ textAlign: "left", marginLeft: 10 }}
                              color={themeColors.whiteColor}
                            >
                              Pickup
                            </AppText>
                          </View>

                          <AppText
                            fontSize={12}
                            fontWeight={400}
                            style={{ textAlign: "left", lineHeight: 18 }}
                            numberOfLines={1}
                            color={themeColors.whiteColor}
                          >
                            {storelist?.store?.name}{" "}
                            {storelist?.store?.adresses?.name}
                          </AppText>
                        </View>
                      ) : (
                        <View style={styles.pressableContent}>
                          <View style={styles.switchContainer}>
                            <ToggleMode
                              orderState={orderState}
                              storeSelected={storeSelected}
                              setModalSwitch={setModalSwitch}
                              setChooseStore={setShowModalInfo}
                              inBasket={true}
                              inBasketChoose={inBasketChoose}
                              setInBasketChoose={setInBasketChoose}
                            />
                            <AppText
                              fontSize={14}
                              fontWeight={600}
                              style={{ textAlign: "left", marginLeft: 10 }}
                              color={themeColors.whiteColor}
                            >
                              Pickup
                            </AppText>
                          </View>
                          <AppText
                            color={themeColors.whiteColor}
                            fontSize={12}
                            fontWeight={400}
                            style={{ textAlign: "left", lineHeight: 18 }}
                            numberOfLines={1}
                          >
                            Veiller selectionez un store
                          </AppText>
                        </View>
                      )}
                      <Pressable
                        style={styles.pressableLocation}
                        onPress={() => localisationPress()}
                      >
                        <LocationPin
                          name="location-pin"
                          size={22}
                          color="#CC4242"
                        />
                      </Pressable>
                    </Pressable>
                  )}
                </View>
              </View>
            ) : (
              <View testID="toggleWrapper-test-id" style={[styles.guestCase]}>
                <View style={styles.wrapped}>
                  {sellingType == "delivery" ? (
                    <Pressable
                      style={styles.btnLocationWrapper}
                      onPress={() => doGetLocation()}
                    >
                      <View style={styles.btnLocationTextWrapper}>
                        <AppText
                          fontSize={14}
                          fontWeight={400}
                          style={{ textAlign: "center" }}
                        >
                          Autoriser la localisation
                        </AppText>
                      </View>
                      <View
                        style={{
                          justifyContent: "center",
                        }}
                      >
                        <LocationPin
                          name="location-pin"
                          size={22}
                          color="#CC4242"
                        />
                      </View>
                    </Pressable>
                  ) : (
                    <View style={styles.pickUpUnselectedWrapper}>
                      <View
                        style={{
                          flex: 4,
                          borderRadius: 50,
                        }}
                      >
                        <AppText
                          fontSize={14}
                          fontWeight={600}
                          style={{ textAlign: "left" }}
                        >
                          Pickup
                        </AppText>
                        <AppText
                          fontSize={12}
                          fontWeight={400}
                          style={{ textAlign: "left", lineHeight: 18 }}
                          numberOfLines={1}
                        >
                          Veiller selectionez un store
                        </AppText>
                      </View>
                      <Pressable
                        style={styles.locationPinWrapper}
                        onPress={() => localisationPress()}
                      >
                        <LocationPin
                          name="location-pin"
                          size={22}
                          color="#CC4242"
                        />
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            )}
          </View>
        ) : (
          <View testID="toggleWrapper-test-id" style={[styles.guestCase]}>
            {sellingType == "delivery" ? (
              <View style={styles.wrapped}>
                <Pressable
                  style={styles.btnLocationWrapper}
                  onPress={() => navigation.navigate("Login")}
                >
                  <View style={styles.btnLocationTextWrapper}>
                    <AppText
                      fontSize={14}
                      fontWeight={400}
                      style={{ textAlign: "center" }}
                    >
                      Autoriser la localisation
                    </AppText>
                  </View>
                  <View
                    style={{
                      justifyContent: "center",
                    }}
                  >
                    <LocationPin
                      name="location-pin"
                      size={22}
                      color="#CC4242"
                    />
                  </View>
                </Pressable>
              </View>
            ) : (
              <Pressable style={styles.pickUpModeWrapper}>
                {!isObjEmpty(storelist) ? (
                  <View style={styles.appTextWrapper}>
                    <AppText
                      fontSize={14}
                      fontWeight={600}
                      style={{ textAlign: "left" }}
                    >
                      Pickup
                    </AppText>
                    <AppText
                      fontSize={12}
                      fontWeight={400}
                      style={{ textAlign: "left", lineHeight: 18 }}
                      numberOfLines={1}
                    >
                      {storelist?.store?.name}{" "}
                      {storelist?.store?.adresses?.name}
                    </AppText>
                  </View>
                ) : (
                  <View style={styles.appTextWrapper}>
                    <AppText
                      fontSize={14}
                      fontWeight={600}
                      style={{ textAlign: "left" }}
                    >
                      Pickup
                    </AppText>
                    <AppText
                      fontSize={12}
                      fontWeight={400}
                      style={{ textAlign: "left", lineHeight: 18 }}
                      numberOfLines={1}
                    >
                      Veiller selectionez un store
                    </AppText>
                  </View>
                )}
                <Pressable
                  style={styles.locationPinWrapper}
                  onPress={() => localisationPress()}
                >
                  <LocationPin name="location-pin" size={22} color="#CC4242" />
                </Pressable>
              </Pressable>
            )}
          </View>
        )}
      </View>
      <View testID="Pizza-topping-favorite-modal-test-id">
        <Modal
          visible={showModalInfo}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalChooseStore
            setModelHiddenAddress={setShowModalInfo}
            setInBasketChoose={setInBasketChoose}
            inBasketChoose={inBasketChoose}
          />
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  guestCase: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 0,
  },
  validCase: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "center",
  },
  wrapper: {
    flexDirection: "row",
    height: 34,
    width: "90%",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  pressableContainer: {
    width: "100%",
    flexDirection: "row",
    borderRadius: 50,
  },
  pressableContent: {
    flex: 4,
    borderRadius: 50,
  },
  pressableLocation: {
    borderRadius: 500,
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40,
    backgroundColor: themeColors.quaternary,
  },
  wrapped: {
    flexDirection: "row",
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
  },
  btnLocationWrapper: {
    width: "100%",
    backgroundColor: "white",
    height: 34,
    flexDirection: "row",
    borderRadius: 50,
    borderColor: "#FFACAC",
    borderWidth: 1.5,
    justifyContent: "center",
  },
  btnLocationTextWrapper: {
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
  },
  pickUpUnselectedWrapper: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  locationPinWrapper: {
    borderRadius: 500,
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40,
    backgroundColor: themeColors.quaternary,
  },
  pickUpModeWrapper: {
    width: "90%",
    flexDirection: "row",
    borderRadius: 50,
  },
  appTextWrapper: {
    flex: 4,
    borderRadius: 50,
  },
  switchContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
});
export default ValidateAddress;
