import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Modal, Text, Pressable, Image } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
// import SVGImg from "./../assets/pizza.svg";
import MapView, { Marker, Polyline } from "react-native-maps";
import IconCircle from "react-native-vector-icons/FontAwesome";
import CardStore from "../components/card/CardStore";
import { useCallback, useMemo } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { ScrollView } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";
import { getAllStores } from "../services/Store.service";
import ModalSwitch from "../components/modals/ModalSwitch";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import { useSelector } from "react-redux";
import AnimatedLottieView from "lottie-react-native";
import MapViewDirections from "react-native-maps-directions";
import { themeColors } from "../utils/Theme/Colors";

const windowWidth = Dimensions.get("window").width;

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
  const {
    sellingType,
    networkError,
    setNetworkError,
    setScreenRedirection,
    screenRedirection,
  } = React.useContext(TodoContext) as TodoContextType;
  const [loading, setLoading] = useState(false);
  const [initialRegionMap, setInitialRegionMap] = useState<any>({
    latitude: 35.82143,
    longitude: 10.634422,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const handleSheetChanges = useCallback((index: number) => {}, []);

  const snapPoints = useMemo(() => ["12%", "30%", "60%"], []);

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
  const handleButtonPress = () => {
    const newRegion = {
      latitude: 40.7128,
      longitude: -74.006,
      latitudeDelta: 0.015,
      longitudeDelta: 0.0121,
    };
    setInitialRegionMap(newRegion);
  };
  useEffect(() => {
    doGetAllStores();
  }, [isFocused, networkError]);

  const addressSelected = useSelector(
    (state: Storage) => state.entities.addressSlice.address
  );
  const CurrentLocation = useSelector(
    (state: Storage) => state.entities.locationSlice.user
  );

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
  const coordinatesTrack = (currentStore: any) => {
    if (Boolean(addressSelected?.name)) {
      return [
        {
          latitude: addressSelected.latitude,
          longitude: addressSelected.longtitude,
        },
        {
          latitude: currentStore.store.adresses.latitude,
          longitude: currentStore.store.adresses.longtitude,
        },
      ];
    } else if (Boolean(CurrentLocation?.latitude)) {
      return [
        {
          latitude: CurrentLocation.latitude,
          longitude: CurrentLocation.longtitude,
        },
        {
          latitude: currentStore.store.adresses.latitude,
          longitude: currentStore.store.adresses.longtitude,
        },
      ];
    } else {
      return [];
    }
  };
  useEffect(() => {}, []);

  return (
    <View style={{ flex: 1, height: "100%", zIndex: 1 }}>
      <View testID="Pizza-store-container-test-id" style={[styles.container]}>
        <View>
          <View testID="Pizza-store-header-test-id" style={styles.header}>
            <HomeHeader
              showTotal={false}
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>
          <View testID="Pizza-store-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              setModalSwitch={setModalSwitch}
            />
          </View>

          <View
            testID="Pizza-store-mapView-test-id"
            style={{ height: "90%", width: "100%" }}
          >
            <MapView style={styles.map} region={initialRegionMap}>
              {storeList.length > 0 ? (
                storeList.map((store, index) => {
                  return (
                    <View key={index}>
                      <MapViewDirections
                        origin={originPlace()}
                        destination={{latitude : store?.store?.adresses?.latitude , longitude : store?.store?.adresses?.longtitude}}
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
                      <Marker
                        key={index}
                        coordinate={{
                          latitude: store?.store?.adresses?.latitude,
                          longitude: store?.store?.adresses?.longtitude,
                        }}
                        title={store?.store?.name}
                        description={store?.store?.adresses?.name}
                        pinColor="green"
                        style={{ height: 20, width: 20 }}
                      >
                        <Image
                          source={require("./../assets/pin-store.png")}
                          style={{
                            height: "100%",
                            width: "100%",
                            resizeMode: "contain",
                          }}
                        />
                      </Marker>
                      {/* <Polyline
                        coordinates={coordinatesTrack(store)}
                        strokeWidth={4}
                        strokeColor="#edaabb"
                      /> */}
                    </View>
                  );
                })
              ) : (
                <></>
              )}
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
        style={{ width: "97%", alignSelf: "center", marginHorizontal: "1.5%" }}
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
                <View testID="Stores-container-test-id" key={index}>
                  <CardStore
                    currentStore={currentStore}
                    setInitialRegionMap={setInitialRegionMap}
                  />
                </View>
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
    height: "7%",
  },
  head: {
    height: "9%",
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
