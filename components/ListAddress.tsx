import { Pressable, ScrollView, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import SelectedAddressCard from "./card/SelectedAddressCard";
import UnselectedAddressCard from "./card/UnselectedAddressCard";
import Address from "../utils/interfaces/Address";
import { useState } from "react";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import CirclePlusIcon from "react-native-vector-icons/Feather";
interface props {
  data: Address[];
  setModelHiddenAddAddress: (args: boolean) => void;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  doDeleteSelectedAddress : any
}

const ListAddress = ({
  data,
  setModelHiddenAddAddress,
  doDeleteAddress,
  doUpdateStatusAddress,
  doDeleteSelectedAddress
}: props) => {
  const [selectedAddress, setSelectedAddress] = useState<string>();
  const [selectedAddressSelected , setSelectedAddressSelected] = useState(false)
  return (
    <View testID="container-list-address-test-id" style={{ height: "100%" }}>
      <View style={{ height: "85%", marginTop: 25 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View testID="data-count-test-id">
            {data?.length > 0 ? (
              data.map(
                (add, index) =>
                  add.isSelected && (
                    <View key={index}>
                      <SelectedAddressCard addr={add} selectedAddressSelected={selectedAddressSelected} setSelectAddressSelected={setSelectedAddressSelected} data={data} doDeleteSelectedAddress={doDeleteSelectedAddress} />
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
      {/* <AppButton
        // onPress={() => submitAddress()}
        onPress={() => setModelHiddenAddAddress(true)}
        title="Ajouter une adresse"
        style={styles.btnSavePressable}
        fontSize={16}
        fontWeigth={600}
        textColor={themeColors.whiteColor}
      /> */}
    </View>
  );
};

const styles = StyleSheet.create({
  addAddressBtn: {
    flexDirection: "row",
    width: "30%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  btnSavePressable: {
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,
    borderRadius: 9,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 10,
    borderWidth: 2,
    width: "100%",
    height: WINDOW_HEIGHT * 0.075,
  },
});
export default ListAddress;
