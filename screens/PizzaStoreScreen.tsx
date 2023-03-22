import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Modal, Text, Pressable, Image } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
// import SVGImg from "./../assets/pizza.svg";
import MapView, { Marker } from "react-native-maps";
import IconCircle from "react-native-vector-icons/FontAwesome";
import CardStore from "../components/card/CardStore";
import { Store } from "../utils/mock/PizzaClientDataList";
import { useCallback, useMemo } from "react";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { ScrollView, FlatList } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";
import { getAllStores } from "../services/Store.service";
import ModalSwitch from "../components/modals/ModalSwitch";
const windowWidth = Dimensions.get("window").width;

interface CStore {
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
export const PizzaStoreScreen = () => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modelHiddenAddress, setModelHiddenAddress] = useState<boolean>(false);
  const isFocused = useIsFocused();
  const [storeList, setStoreList] = useState<CStore[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [modalSwitch, setModalSwitch] = useState(false);

  const handleSheetChanges = useCallback((index: number) => {}, []);
  const sheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["3%", "25%", "50%"], []);

  const doGetAllStores = () => {
    getAllStores()
      .then((response) => {
        if (response.success) {
          setStoreList(response.content);
          setSuccess(true);
        } else {
          setError(true);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    doGetAllStores();
  }, [isFocused]);

  console.log("shotest loc", storeList[0]?.store?.adresses);

  return (
    <View style={{ flex: 1, height: "100%", zIndex: 1 }}>
      <View testID="Pizza-store-container-test-id" style={[styles.container]}>
        <View>
          <View testID="Pizza-store-header-test-id" style={styles.header}>
            <HomeHeader showTotal={false} />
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
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: 35.82143,
                longitude: 10.634422,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
            >
              {storeList.length > 0 ? (
                storeList.map((store, index) => {
                  // <View></View>
                  console.log("store ======", store?.store?.adresses?.latitude);

                  return (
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
                        style={{ height: "100%" , width: "100%", resizeMode: "contain" }}
                      />
                    </Marker>
                  );
                })
              ) : (
                <></>
              )}
            </MapView>
          </View>
        </View>
      </View>
      <View testID="Pizza-store-modal-edit-address-test-id">
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
        </Modal>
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
        style={{width : "95%" , alignSelf : "center"  , marginHorizontal : "2.5%"}}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {storeList.length > 0 ? (
            storeList?.map((currentStore: any, index: any) => (
              // <View></View>
              <View testID="Stores-container-test-id" key={index}>
                <CardStore currentStore={currentStore} />
              </View>
            ))
          ) : (
            <></>
          )}
        </ScrollView>
      </BottomSheet>

      <View
        style={{
          position: "absolute",
          height: 40,
          width: 330,
          backgroundColor: "#FFFFFF",
          alignSelf: "center",
          marginTop: windowWidth * 0.55,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
          zIndex: 2,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <Text style={{ width: "80%" }}></Text>
          <Pressable testID="circle-btn-test-id">
            <IconCircle name="circle-o" size={18} />
          </Pressable>
        </View>
      </View>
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
    height: "12%",
  },
  head: {
    height: "8%",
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
