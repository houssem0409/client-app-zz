import { NavigationContext } from "@react-navigation/native";
import React, { useContext } from "react";
import { Pressable, View, StyleSheet, Image } from "react-native";
import AppText from "../Buttons/AppText";
import { useSelector, useStore } from "react-redux";

import { Store } from "redux";
import Icon from "react-native-vector-icons/AntDesign";
import { distance, doChooseStore } from "../../utils";
import { AppContext } from "../../utils/Theme/ThemeContext";
import { themeColors } from "../../utils/Theme/Colors";
import Open from "./../../assets/ouvert.svg";
import Close from "./../../assets/Fermé.svg";

interface CStore {
  currentStore?: {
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
}: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const CurrentLocation = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const stateAccount = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const { setModalSwitch, doChooseStoreAndChangeMode, sellingType } =
    useContext(AppContext);
  const store = useStore() as Store;



  const calculDistance = () => {
    if (Boolean(CurrentLocation?.latitude)) {
      return distance(
        CurrentLocation?.latitude,
        CurrentLocation?.longtitude,
        currentStore?.store?.adresses?.latitude,
        currentStore?.store?.adresses?.longtitude
      );
    } else {
      return 0;
    }
  };

  const getTodaySchedule = (schedule) => {
    // Map JavaScript's day number to your schedule's day names
    const daysMap = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    // Get today's day name
    const todayName = daysMap[new Date().getDay()];

    // Find today's schedule
    const todaySchedule = schedule?.find((entry) => entry.day === todayName);

    if (todaySchedule) {
      return `from: ${todaySchedule.open} to ${todaySchedule.close}`;
    } else {
      return "Closed today.";
    }
  };
  console.log(
    getTodaySchedule(currentStore?.store?.openDays),
    currentStore?.store?.active
  );


  return (
    <Pressable
      testID="store-Card-test-id"
      onPress={() =>
        sellingType == "delivery"
          ? doChooseStoreAndChangeMode(
              store,
              currentStore,
              setModalHiden,
              setModalSwitch
            )
          : doChooseStore(
              store,
              currentStore,
              setInitialRegionMap,
              navigation,
              setModalHiden
            )
      }
    >
      <View
        style={[
          styles.storeWrapper,
          !currentStore?.store?.active ? { opacity: 0.5 } : {},
        ]}
      >
        <View
          style={[
            styles.imageContainer,
            !currentStore?.store?.active
              ? { backgroundColor: themeColors.secondaryGray }
              : { backgroundColor: themeColors.secondaryColor },
          ]}
        >
          <Image
            source={require("./../../assets/PickupIcon.png")}
            style={styles.imageStyle}
          />
        </View>
        <View style={{ justifyContent: "center", width: "55%" }}>
          <AppText testID="store-name-test-id" fontSize={13} fontWeight={600}>
            {currentStore?.store?.name}
          </AppText>
          <View
            style={{
              width: "100%",
              height: 30,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <AppText
              testID="store-address-test-id"
              fontSize={13}
              fontWeight={400}
            >
              {getTodaySchedule(currentStore?.store?.openDays)}
            </AppText>
            {currentStore?.store?.active ? (
              <Open style={{ alignSelf: "center" }} />
            ) : (
              <Close style={{ alignSelf: "center" }} />
            )}
          </View>
          <AppText
            testID="store-address-test-id"
            fontSize={13}
            fontWeight={400}
          >
            {currentStore?.store?.adresses?.name}
          </AppText>
        </View>
        {Boolean(setInitialRegionMap) ? (
          <Pressable
            style={styles.pressable}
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
      <View style={styles.emptyWrapper}></View>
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
  imageContainer: {
    width: 50,
    height: 50,
    margin: 15,
    justifyContent: "center",
    borderRadius: 500,
    alignItems: "center",
  },
  imageStyle: {
    height: "50%",
    width: "50%",
    resizeMode: "contain",
    alignSelf: "center",
  },
  pressable: {
    width: "20%",
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  emptyWrapper: {
    borderWidth: 0.8,
    borderStyle: "solid",
    borderColor: "#e2e2e2",
    backgroundColor: "black",
    borderRadius: 6,
    width: "90%",
    alignSelf: "center",
  },
});
export default CardStore;
