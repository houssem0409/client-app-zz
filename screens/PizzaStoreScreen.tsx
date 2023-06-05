import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Modal, Image, Pressable } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import MapView, { Marker } from "react-native-maps";
import CardStore from "../components/card/CardStore";
import { useCallback, useMemo } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { ScrollView } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";
import { getAllStores } from "../services/Store.service";
import ModalSwitch from "../components/modals/ModalSwitch";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { useSelector } from "react-redux";
import AnimatedLottieView from "lottie-react-native";
import MapViewDirections from "react-native-maps-directions";
import { LinearGradient } from "expo-linear-gradient";
import { distance } from "../utils";
import AppText from "../components/Buttons/AppText";
import PinStore from "./../assets/PinStore.svg";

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
export const PizzaStoreScreen = (): React.ReactElement => {
  const [modelHiddenAddress, setModelHiddenAddress] = useState<boolean>(false);
  const isFocused = useIsFocused();
  const [storeList, setStoreList] = useState<CStore[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [modalSwitch, setModalSwitch] = useState(false);
  const { setNetworkError, setScreenRedirection, sellingType } =
    React.useContext(TodoContext) as TodoContextType;
  const [loading, setLoading] = useState(false);
  const [initialRegionMap, setInitialRegionMap] = useState<any>({
    latitude: 35.82143,
    longitude: 10.634422,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [distanceToStore, setDistanceToStore] = useState<number>();
  const [shortestLoaction, setShortestLoaction] = useState();
  const handleSheetChanges = useCallback((index: number) => {}, []);
  const [storeShownInMap, setStoreShownInMap] = useState([]);
  const snapPoints = useMemo(() => ["12%", "30%", "60%"], []);
  const handleButtonClick = (index) => {
    console.log("index =>=>", index);

    bottomSheetRef.current.snapToIndex(index);
  };
  const doGetAllStores = () => {
    setLoading(true);
    getAllStores()
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setScreenRedirection("PizzaStore");
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setLoading(false);
          setError(true);
          return;
        }
        if (response.success) {
          setLoading(false);
          setStoreList(response.content);
          setSuccess(true);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  useEffect(() => {
    doGetAllStores();
  }, []);

  const addressSelected = useSelector(
    (state: Storage) => state.entities.addressSlice.address
  );
  const CurrentLocation = useSelector(
    (state: Storage) => state.entities.locationSlice.user
  );
  function getTheNearestStore(storeList): void {
    let shortestDistance = Infinity;
    let closestLocation = null;

    storeList.forEach((location: any) => {
      if (Boolean(addressSelected?.name)) {
        const d = distance(
          addressSelected?.latitude,
          addressSelected?.longtitude,
          location.store?.adresses.latitude,
          location.store?.adresses.longtitude
        );
        if (d < shortestDistance) {
          shortestDistance = d;
          closestLocation = location;
        }
      } else if (Boolean(CurrentLocation?.latitude)) {
        const d = distance(
          CurrentLocation.latitude,
          CurrentLocation.longtitude,
          location.store.adresses.latitude,
          location.store.adresses.longtitude
        );
        if (d < shortestDistance) {
          shortestDistance = d;
          closestLocation = location;
        }
      } else {
        return;
      }
    });

    setDistanceToStore(shortestDistance);
    setShortestLoaction(closestLocation);
  }
  function getTheListStoreToShowTraject(storeList): void {
    storeList.forEach((location: any) => {
      if (Boolean(addressSelected?.name)) {
        const d = distance(
          addressSelected?.latitude,
          addressSelected?.longtitude,
          location.store?.adresses.latitude,
          location.store?.adresses.longtitude
        );

        if (d < 900) {
          setStoreShownInMap((prevStoreList) => [...prevStoreList, location]);
        }
      } else if (Boolean(CurrentLocation?.latitude)) {
        const d = distance(
          CurrentLocation.latitude,
          CurrentLocation.longtitude,
          location.store.adresses.latitude,
          location.store.adresses.longtitude
        );
        if (d < 900) {
          setStoreShownInMap((prevStoreList) => [...prevStoreList, location]);
        }
      } else {
        return;
      }
    });
  }

  const originPlace = () => {
    if (Boolean(addressSelected?.name)) {
      const org = {
        latitude: addressSelected.latitude,
        longitude: addressSelected.longtitude,
      };
      return org;
    } else if (Boolean(CurrentLocation?.latitude)) {
      const orgCurrent = {
        latitude: CurrentLocation.latitude,
        longitude: CurrentLocation.longtitude,
      };
      return orgCurrent;
    }
  };

  useEffect(() => {
    if (storeList.length > 0) {
      getTheNearestStore(storeList);
      getTheListStoreToShowTraject(storeList);
    }
    return () => setStoreShownInMap([]);
  }, [isFocused, storeList.length]);

  return (
    <View style={{ flex: 1, height: "100%", zIndex: 1 }}>
      <View testID="Pizza-store-container-test-id" style={[styles.container]}>
        <View>
          <LinearGradient
            colors={
              sellingType == "delivery"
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
            testID="Pizza-store-mapView-test-id"
            style={{ height: "90%", width: "100%" }}
          >
            <MapView style={styles.map} region={initialRegionMap}>
              {storeList.length > 0 ? (
                storeList.map((store, index) => {
                  return (
                    <View key={index}>
                      {!Boolean(CurrentLocation?.latitude) &&
                      !Boolean(addressSelected?.name) ? (
                        <></>
                      ) : (
                        storeShownInMap.map((storemap, index) => (
                          <MapViewDirections
                            key={index}
                            origin={originPlace()}
                            destination={{
                              latitude: storemap?.store?.adresses?.latitude,
                              longitude: storemap?.store?.adresses?.longtitude,
                            }}
                            apikey="AIzaSyDQdZ3NJ_ScT4WsJG00f1drRUksu062db4"
                            strokeWidth={3}
                            strokeColor="#0E7EC2"
                            mode="DRIVING"
                            optimizeWaypoints={true}
                            resetOnChange={true}
                            precision={"high"}
                            splitWaypoints={true}
                            tappable={true}
                            geodesic={true}
                            language="fr"
                            timePrecision="now"
                            region="Tunisia"
                          />
                        ))
                      )}

                      <Marker
                        key={index}
                        coordinate={{
                          latitude: store?.store?.adresses?.latitude,
                          longitude: store?.store?.adresses?.longtitude,
                        }}
                        title={store?.store?.name}
                        description={store?.store?.adresses?.name}
                        pinColor="green"
                      >
                        <View
                          style={{
                            height: 50,
                            width: 50,
                            alignSelf: "center",
                            justifyContent: "center",
                          }}
                        >
                          <PinStore fontSize={12} />
                        </View>
                      </Marker>
                    </View>
                  );
                })
              ) : (
                <></>
              )}
              {
                !Boolean(addressSelected?.name) && !Boolean(CurrentLocation?.name) ?
                (<></>)
                : (
                  
              <Marker
                coordinate={
                  Boolean(addressSelected?.name)
                    ? {
                        latitude: addressSelected?.latitude,
                        longitude: addressSelected?.longtitude,
                      } 
                    : Boolean(CurrentLocation?.name) ? {
                        latitude: CurrentLocation?.latitude,
                        longitude: CurrentLocation.longtitude,
                      }: {
                        latitude: 0,
                        longitude: 0,
                      }
                }
              >
                <View
                  style={{
                    height: 50,
                    width: 50,
                    alignSelf: "center",
                    justifyContent: "center",
                  }}
                >
                  <AnimatedLottieView
                    source={require("./../assets/lottie-animations/PinMe.json")}
                    autoPlay
                    loop
                    style={{
                      alignSelf: "center",
                      width: "100%",
                      height: "100%",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  />
                  {/* <PinMe fontSize={12} /> */}
                </View>
              </Marker>
                )
              }
            </MapView>
          </View>
        </View>
      </View>

      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal visible={modalSwitch} transparent={true} animationType="fade">
          <ModalSwitch setModalSwitch={setModalSwitch} />
        </Modal>
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        index={1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
        style={{ width: "100%", alignSelf: "center" }}
      >
        {loading ? (
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={{
              alignSelf: "center",
              width: "50%",
              height: "60%",
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {storeList.length > 0 ? (
              storeList?.map((currentStore: CStore, index: any) => (
                <Pressable testID="Stores-container-test-id" key={index}>
                  <CardStore
                    currentStore={currentStore}
                    setInitialRegionMap={setInitialRegionMap}
                    handleButtonClick={handleButtonClick}
                  />
                </Pressable>
              ))
            ) : (
              <></>
            )}
          </ScrollView>
        )}
      </BottomSheet>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
  },
  header: {
    height: "47%",
  },
  head: {
    height: "53%",
  },
  modelPizza: {
    height: "100%",
    width: "100%",
  },
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "100%",
  },

  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
  },
});
