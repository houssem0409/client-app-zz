import { Pressable, ScrollView, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import SelectedAddressCard from "./card/SelectedAddressCard";
import UnselectedAddressCard from "./card/UnselectedAddressCard";
import Address from "../utils/interfaces/Address";
import { useState } from "react";
import CirclePlusIcon from "react-native-vector-icons/Feather";
import { useSelector, useStore } from "react-redux";
import { Button } from "react-native-paper";
import { Store } from "redux";
interface props {
  data: Address[];
  setModelHiddenAddAddress: (args: boolean) => void;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  doDeleteSelectedAddress: (args: any) => void;
}

const ListAddress = ({
  data,
  setModelHiddenAddAddress,
  doDeleteAddress,
  doUpdateStatusAddress,
  doDeleteSelectedAddress,
  actualAddressChoosen,
  setActualAddressChoosen,
}: any) => {
  const [selectedAddress, setSelectedAddress] = useState<string>();
  const [selectedAddressSelected, setSelectedAddressSelected] = useState(false);
  const store = useStore() as Store;

  var ActualAddressName = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user?.name?._j
  );
  var ActualAddressLatitude = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user?.latitude
  );
  var ActualAddressLongtitude = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user?.longtitude
  );
  var ActuelAddress = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );


  const chooseActuelAddress = () => {
    const actAddress = {
      name: ActualAddressName,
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
  console.log(ActualAddressName);
  
  

  return (
    <View testID="container-list-address-test-id" style={{ height: "100%" }}>
      <View style={{ height: "85%", marginTop: 25 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable
            style={[
              ActuelAddress?.isActuel
                ? { backgroundColor: themeColors.btnGreen }
                : { backgroundColor: "#fff" },
              styles.buttonActuals,
            ]}
            onPress={() => chooseActuelAddress()}
          >
            <AppText color="#A1A1A1">Position Actuelle </AppText>
            <AppText fontWeight={400} color="#000">
              {ActualAddressName}
            </AppText>
          </Pressable>
          <View testID="data-count-test-id">
            {data?.length > 0 ? (
              data.map(
                (add, index) =>
                  add.isSelected &&  (
                    <View key={index} style={{ marginTop: 10 }}>
                      <AppText color={themeColors.btnGreen}>Position sélectionnée</AppText>
                      <SelectedAddressCard
                        addr={add}
                        selectedAddressSelected={selectedAddressSelected}
                        setSelectAddressSelected={setSelectedAddressSelected}
                        data={data}
                        doDeleteSelectedAddress={doDeleteSelectedAddress}
                        doUpdateStatusAddress={doUpdateStatusAddress}
                      />
                    </View>
                  )
              )
            ) : (
              <></>
            )}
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
                  <CirclePlusIcon name="plus" size={30} />
                </Pressable>
              </View>
              {data?.length > 0 ? (
                data.map(
                  (addr, index) =>
                    addr.isSelected == false && (
                      <View key={index}>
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
              ) : (
                <></>
              )}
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
  },
});
export default ListAddress;
