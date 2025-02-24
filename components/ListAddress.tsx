import { Pressable, View, StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import SelectedAddressCard from "./card/SelectedAddressCard";
import UnselectedAddressCard from "./card/UnselectedAddressCard";
import Address from "../utils/interfaces/Address";
import { useState } from "react";
import CirclePlusIcon from "react-native-vector-icons/Feather";
import { useSelector, useStore } from "react-redux";
import { Store } from "redux";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React from "react";

interface Props {
  data: Address[];
  setModelHiddenAddAddress: (args: boolean) => void;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  doDeleteSelectedAddress: (args: any) => void;
  actualAddressChoosen: boolean;
  setActualAddressChoosen: (args: boolean) => void;
  setLoading : any
}

const ListAddress = ({
  data = [],
  setModelHiddenAddAddress,
  doDeleteAddress,
  doUpdateStatusAddress,
  doDeleteSelectedAddress,
  actualAddressChoosen,
  setActualAddressChoosen,
  setLoading
}: Props) => {
  const [selectedAddress, setSelectedAddress] = useState<string>();
  const [selectedAddressSelected, setSelectedAddressSelected] = useState(false);
  const store = useStore() as Store;
  

  const ActualAddressName = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user || {}
  );
  const ActualAddressLatitude = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user?.latitude || 0
  );
  const ActualAddressLongtitude = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user?.longtitude || 0
  );
  const ActuelAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address || {}
  );

  const currentLocation = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user || {}
  );

  // Helper function to safely extract the name
  const getSafeName = (name: any) => {
    if (typeof name === "string") {
      return name;
    } else if (name && typeof name === "object" && name.value) {
      return name.value;
    }
    return "Unknown";
  };

  const chooseActuelAddress = () => {
    const actAddress = {
      name: getSafeName(ActualAddressName?.name),
      latitude: ActualAddressLatitude,
      longtitude: ActualAddressLongtitude,
      isActuel: true,
    };
    try {
      store.dispatch({
        type: "addressSlice/setAddress",
        payload: {
          selected: actAddress,
        },
      });
      setActualAddressChoosen(true);
    } catch (error) {
      console.log("error redux store", error);
    }
  };

  return (
    <View testID="container-list-address-test-id" style={{ height: "100%" }}>
      <AppText>Position Actuelle :</AppText>
      <Pressable
        style={[
          ActuelAddress?.isActuel
            ? { backgroundColor: themeColors.btnGreen }
            : { backgroundColor: "#fff" },
          styles.buttonActuals,
        ]}
        onPress={chooseActuelAddress}
      >
        <AppText fontWeight={400} color={"#000"}>
          {getSafeName(ActualAddressName?.name)}
        </AppText>
      </Pressable>
      <View style={{ flex: 1, marginTop: 25 , maxHeight : "74%" }}>
      <ScrollView showsVerticalScrollIndicator={false}>

          <View  testID="data-count-test-id">
            {data.length > 0
              ? data.map(
                  (add, index) =>
                    add?.isSelected && (
                      <View key={index} style={{ marginTop: 10 }}>
                        <AppText color={themeColors.btnGreen}>
                          Position sélectionnée
                        </AppText>
                        <SelectedAddressCard
                          addr={add}
                          selectedAddressSelected={selectedAddressSelected}
                          setSelectAddressSelected={setSelectedAddressSelected}
                          data={data}
                          doDeleteSelectedAddress={doDeleteSelectedAddress}
                          doUpdateStatusAddress={doUpdateStatusAddress}
                          setLoading={setLoading}
                        />
                      </View>
                    )
                )
              : null}
            <View style={{ marginTop: 15 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <AppText
                  fontSize={16}
                  fontWeight={400}
                  color={themeColors.TextColor}
                >
                  Autre adresses
                </AppText>
                <Pressable onPress={() => setModelHiddenAddAddress(true)}>
                  <CirclePlusIcon name="plus" size={30} color={themeColors.btnGreen} />
                </Pressable>
              </View>
              {data.length > 0
                ? data.map(
                    (addr, index) =>
                      !addr?.isSelected && (
                        <View key={index} style={{ marginTop: 10 }}>
                          <UnselectedAddressCard
                            addr={addr}
                            doDeleteAddress={doDeleteAddress}
                            doUpdateStatusAddress={doUpdateStatusAddress}
                            selectedAddress={selectedAddress}
                            setSelectedAddress={setSelectedAddress}
                          />
                        </View>
                      )
                  )
                : null}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonActuals: {
    flexDirection: "column",
    height: "auto",
    padding: 10,
    width: "100%",
    borderRadius: 9,
    shadowColor: "#0000008C",
    shadowOffset: {
      width: -2,
      height: 4,
    },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 6,
    marginTop: 10,
  },
});

export default ListAddress;
