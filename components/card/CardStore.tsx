import { NavigationContext } from "@react-navigation/native";
import React from "react";
import { Pressable, View, StyleSheet, Image } from "react-native";
import AppText from "../Buttons/AppText";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import Icon from "react-native-vector-icons/AntDesign";
import { distance } from "../../utils";

interface CStore {
  currentStore: {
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
  };
  setInitialRegionMap?: (args: any) => void;
  setModalHiden?: any;
  handleButtonClick?: any;
}
const CardStore = ({
  currentStore,
  setInitialRegionMap,
  setModalHiden,
  handleButtonClick,
}: CStore) => {
  const navigation: any = React.useContext(NavigationContext);
  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const store = useStore() as Store;

  const doChooseStore = () => {
    try {
      store.dispatch({
        type: "storeSlice/setStore",
        payload: { currentStore: currentStore },
      });
      if (Boolean(setInitialRegionMap)) {
        navigation.navigate("Home");
      } else {
        setModalHiden(false);
      }
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const addressSelected = useSelector(
    (state: Storage) => state.entities.addressSlice.address
  );
  const CurrentLocation = useSelector(
    (state: Storage) => state.entities.locationSlice.user
  );

  const calculDistance = () => {
    if (Boolean(addressSelected?.name)) {
      return distance(
        addressSelected.latitude,
        addressSelected.longtitude,
        currentStore.store.adresses.latitude,
        currentStore.store.adresses.longtitude
      );
    } else if (Boolean(CurrentLocation?.latitude)) {
      return distance(
        CurrentLocation.latitude,
        CurrentLocation.longtitude,
        currentStore.store.adresses.latitude,
        currentStore.store.adresses.longtitude
      );
    } else {
      return 0;
    }
  };
  console.log(Boolean(stateAccount));

  return (
    <Pressable testID="store-Card-test-id" onPress={() => doChooseStore()}>
      <View style={styles.storeWrapper}>
        <View
          style={{
            width: 50,
            height: 50,
            margin: 15,
            backgroundColor: "#FEBF3F",
            justifyContent: "center",
            borderRadius: 500,
            alignItems: "center",
          }}
        >
          <Image
            source={require("./../../assets/PickupIcon.png")}
            style={{
              height: "50%",
              width: "50%",
              resizeMode: "contain",
              alignSelf: "center",
            }}
          />
        </View>
        <View style={{ justifyContent: "center", width: "55%" }}>
          <AppText testID="store-name-test-id" fontSize={13} fontWeight={600}>
            {currentStore?.store?.name}
          </AppText>
          <AppText
            testID="store-address-test-id"
            fontSize={13}
            fontWeight={400}
          >
            {currentStore?.store?.adresses.name}
          </AppText>
        </View>
        {Boolean(setInitialRegionMap) ? (
          <Pressable
            style={{
              width: "20%",
              justifyContent: "flex-end",
              alignItems: "flex-end",
            }}
            onPress={() => {
              const newRegion = {
                latitude: currentStore?.store?.adresses.latitude,
                longitude: currentStore?.store?.adresses.longtitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              };
              setInitialRegionMap(newRegion);
              handleButtonClick(0);
            }}
          >
            <Icon name="eye" size={24} />
            <View>
              {Boolean(stateAccount) ? (
                <AppText fontSize={14} fontWeight={400}>
                  {calculDistance().toFixed(1)} km
                </AppText>
              ) : (
                <AppText fontSize={14} fontWeight={400}>
                  --:-- km
                </AppText>
              )}
            </View>
          </Pressable>
        ) : (
          <View>
            {Boolean(stateAccount) ? (
              <AppText fontSize={14} fontWeight={400}>
                {calculDistance().toFixed(1)} km
              </AppText>
            ) : (
              <AppText fontSize={14} fontWeight={400}>
                --:-- km
              </AppText>
            )}
          </View>
        )}
      </View>
      <View
        style={{
          borderWidth: 0.8,
          borderStyle: "solid",
          borderColor: "#e2e2e2",
          backgroundColor: "black",
          borderRadius: 6,
          width: "90%",
          alignSelf: "center",
        }}
      ></View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 620,
    width: "95%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: 450,
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    borderStyle: "solid",
    padding: 10,
    backgroundColor: "white",
  },
  storeWrapper: {
    height: 100,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
});
export default CardStore;
