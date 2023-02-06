import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View, Modal } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import DefaultPizzaList from "../components/card/DefaultPizzaList";

export const PizzaDefaultScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modalhidden, setModalHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
  const [myQuantity, setMyQuantity] = useState(1);
  const [pizzaSize, setPizzaSize] = useState("S");
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={{ flex: 1 }}>
      <View
        testID="Pizza-default-screen-container-test-id"
        style={[styles.container]}
      >
        <View style={{ height: "100%" }}>
          <View testID="Pizza-default-header-test-id" style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View testID="Pizza-default-head-test-id" style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>

          <View
            testID="Pizza-default-list-test-id"
            style={{ height: "65%", justifyContent: "center" }}
          >
            <DefaultPizzaList
              setModalHidden={setModalHidden}
              sellingType={sellingType}
            />
          </View>
          <View
            testID="Pizza-default-btn-start-test-id"
            style={{
              height: "25%",
              width: "100%",
              justifyContent: "flex-start",
            }}
          >
            <View style={{ height: "30%", width: "100%" }}>
              <AppButton
                onPress={() => navigation.navigate("PizzaSize")}
                title={"start"}
                textColor={sellingType == "delivery" ? themeColors.TextColor : themeColors.whiteColor} 
                fontSize={20}
                fontWeigth={700}
                style={[
                  sellingType == "delivery"
                    ? { backgroundColor: themeColors.yellowGold , borderColor : themeColors.yellowGold }
                    : { backgroundColor: themeColors.btnGreen , borderColor : themeColors.btnGreen },
                  styles.startBtn,
                ]}
                width="49%"
              />
            </View>
          </View>
        </View>
      </View>
      <View testID="Pizza-default-modal-test-id">
        <DefaultPizzaCommande
          setModalHidden={setModalHidden}
          modalhidden={modalhidden}
          state={state}
          setState={setState}
          setPrepare={setPrepare}
          setPizzaSize={setPizzaSize}
          setMyQuantity={setMyQuantity}
          myQuantity={myQuantity}
          pizzaSize={pizzaSize}
        />
      </View>
      <View
      testID="Pizza-default-modal-edit-address-test-id"
      >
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
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  startBtn: {
    height: "90%",
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    alignItems: "center",
  },
});
