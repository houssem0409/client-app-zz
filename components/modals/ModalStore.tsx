import React, { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
// import SVGImg from "./../assets/pizza.svg";
import { useCallback, useMemo } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { ScrollView } from "react-native-gesture-handler";
import { NavigationContext } from "@react-navigation/native";
import { ListStore } from "../../utils/mock/IngrediantFakeData";
import CardStore from "../card/CardStore";
import { Store } from "../../utils/mock/PizzaClientDataList";
interface CStore {
  currentStore: {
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
const ModalStore = () => {
  const navigation: any = React.useContext(NavigationContext);

  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);
  const sheetRef = useRef<BottomSheet>(null);

  const snapPoints = useMemo(() => ["25%", "50%"], []);
  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={1}
      snapPoints={snapPoints}
      onChange={handleSheetChanges}
    >
      <ScrollView>
        {ListStore?.map((currentStore: any, index: any) => (
          <View testID="Stores-container-test-id" key={index}>
            <CardStore currentStore={currentStore} />
          </View>
        ))}
      </ScrollView>
    </BottomSheet>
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
    borderColor: "black",
    borderWidth: 2,
  },
  storeWrapper: {
    height: 100,
    width: "100%",
    flexDirection: "row",
  },
  BigCircle: {
    height: 48,
    width: 48,
    backgroundColor: "#F6E0E0",
    borderRadius: 28,
    zIndex: 1,
  },
  SmallCircle: {
    height: 29,
    width: 29,
    backgroundColor: "#F6E0E0",
    borderRadius: 18,
    marginLeft: 35,
    position: "absolute",
    marginTop: 30,
    zIndex: 2,
  },
  StoreContainer: {
    height: 45,
    width: 45,
    position: "absolute",
    marginLeft: 20,
    marginTop: 10,
    zIndex: 3,
  },
});
export default ModalStore;
