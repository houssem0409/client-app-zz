import React, { useRef } from "react";
import { View } from "react-native";
// import SVGImg from "./../assets/pizza.svg";
import { useCallback, useMemo } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { ScrollView } from "react-native-gesture-handler";
import { ListStore } from "../../utils/mock/IngrediantFakeData";
import CardStore from "../card/CardStore";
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
  const bottomSheetRef = useRef<BottomSheet>(null);

  const handleSheetChanges = useCallback((index: number) => {
    console.log("handleSheetChanges", index);
  }, []);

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

export default ModalStore;
