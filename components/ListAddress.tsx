import { Pressable, ScrollView, View, StyleSheet } from "react-native";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "./Buttons/AppText";
import PlusIcon from "react-native-vector-icons/AntDesign";
import SelectedAddressCard from "./card/SelectedAddressCard";
import UnselectedAddressCard from "./card/UnselectedAddressCard";
import Address from "../utils/interfaces/Address";

interface props {
  data: Address[];
  setModelHiddenAddAddress: (args: boolean) => void;
  doDeleteAddress: (args: string) => void;
  doUpdateStatusAddress: (args: string) => void;
}

const ListAddress = ({
  data,
  setModelHiddenAddAddress,
  doDeleteAddress,
  doUpdateStatusAddress,
}: props) => {
  return (
    <View testID="container-list-address-test-id" style={{ height: "100%" }}>
      <View style={{ flexDirection: "row" }}>
        <AppText fontSize={18} fontWeight={700} style={{ width: "70%" }}>
          Address
        </AppText>
        <Pressable
          testID="btn-list-address-test-id"
          style={styles.addAddressBtn}
          onPress={() => setModelHiddenAddAddress(true)}
        >
          <PlusIcon name="plus" size={18} />
          <AppText fontSize={14} fontWeight={700}>
            Add address
          </AppText>
        </Pressable>
      </View>
      <View style={{ height: "55%", marginTop: 5 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View testID="data-count-test-id">
            {data?.length > 0 ? (
              data.map(
                (add, index) =>
                  add.isSelected && (
                    <View key={index}>
                      <SelectedAddressCard add={add} />
                    </View>
                  )
              )
            ) : (
              <></>
            )}
            <View style={{ marginTop: 15 }}>
              <AppText
                fontSize={14}
                fontWeight={700}
                color={themeColors.grayBorderInput}
              >
                other address
              </AppText>
              {data?.length > 0 ? (
                data.map(
                  (addr, index) =>
                    addr.isSelected == false && (
                      <View key={index}>
                        <UnselectedAddressCard
                          addr={addr}
                          doDeleteAddress={doDeleteAddress}
                          doUpdateStatusAddress={doUpdateStatusAddress}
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
      <Pressable style={styles.btnSavePressable}>
        <AppText
          fontSize={20}
          fontWeight={700}
          color={themeColors.whiteColor}
          style={styles.btnSaveText}
        >
          Save
        </AppText>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  btnSavePressable: {
    height: 48,
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: themeColors.btnGreen,
    bottom: 0,

    borderRadius: 6,
    borderColor: themeColors.btnGreen,
    borderStyle: "solid",
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
  },
  btnSaveText: {
    fontSize: 20,
    fontWeight: "700",
    color: themeColors.whiteColor,
  },

  highContainer: {
    marginTop: "30%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "95%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    borderWidth: 2,
    backgroundColor: "white",
    padding: 10,
  },
  addAddressBtn: {
    flexDirection: "row",
    width: "30%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
});
export default ListAddress;
