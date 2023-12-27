import { Pressable, ScrollView, View } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import SelectedAddressCard from "./card/SelectedAddressCard";
import UnselectedAddressCard from "./card/UnselectedAddressCard";
import Address from "../utils/interfaces/Address";
import { useState } from "react";
import CirclePlusIcon from "react-native-vector-icons/Feather";
interface props {
  data: Address[];
  setModelHiddenAddAddress: (args: boolean) => void;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
  doDeleteSelectedAddress: (args : any) => void;
}

const ListAddress = ({
  data,
  setModelHiddenAddAddress,
  doDeleteAddress,
  doUpdateStatusAddress,
  doDeleteSelectedAddress,
}: props) => {
  const [selectedAddress, setSelectedAddress] = useState<string>();
  const [selectedAddressSelected, setSelectedAddressSelected] = useState(false);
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
                      <SelectedAddressCard
                        addr={add}
                        selectedAddressSelected={selectedAddressSelected}
                        setSelectAddressSelected={setSelectedAddressSelected}
                        data={data}
                        doDeleteSelectedAddress={doDeleteSelectedAddress}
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

export default ListAddress;
