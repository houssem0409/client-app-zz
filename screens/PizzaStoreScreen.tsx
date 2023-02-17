import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
  Text,
  Pressable,
  PanResponder,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
// import SVGImg from "./../assets/pizza.svg";
import MapView from "react-native-maps";
import ModalStore from "../components/modals/ModalStore";
import IconCircle from "react-native-vector-icons/FontAwesome";
import { useWindowDimensions } from "react-native-web";
import { ListStore } from "../utils/mock/IngrediantFakeData";
import CardStore from "../components/card/CardStore";
import { Store } from "../utils/mock/PizzaClientDataList";
import { useCallback, useMemo } from "react";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { ScrollView, FlatList } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export const PizzaStoreScreen = () => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const isFocused = useIsFocused();

  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);
  const sheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["3%", "25%", "50%"], []);
 
  
  useEffect(() => {
      
  }, [isFocused])

  return (
    <View style={{ flex: 1, height: "100%", zIndex: 1 }}>
      <View testID="Pizza-store-container-test-id" style={[styles.container]}>
        <View>
          <View testID="Pizza-store-header-test-id" style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View testID="Pizza-store-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>
          <View
            testID="Pizza-store-mapView-test-id"
            style={{ height: "90%", width: "100%" }}
          >
            <MapView style={styles.map} />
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
          <ModalEditAddress
            setModelHiddenAddress={setModelHiddenAddress}
            modelHiddenAddress={modelHiddenAddress}
          />
        </Modal>
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        index={1}
        snapPoints={snapPoints}
        onChange={handleSheetChanges}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {ListStore?.map((currentStore: Store, index: any) => (
            <View testID="Stores-container-test-id" key={index}>
              <CardStore currentStore={currentStore} />
            </View>
          ))}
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
