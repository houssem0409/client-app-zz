import React, { useEffect, useState } from "react";
import { StyleSheet, View, Modal, TouchableOpacity } from "react-native";

import { themeColors } from "../utils/Theme/Colors";

import { Dimensions } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import PannierHeader from "../components/headers/PannierHeader";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { Ingrediant, Panier, Product } from "../utils/mock/PizzaClientDataList";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import ModePayementCard from "../components/card/ModePayementCard";
import PanierContentCard from "../components/card/PanierContentCard";
import { user } from "../utils/mock/IngrediantFakeData";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export const PanierScreen = ({ navigation }: any) => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [payement, setPayement] = useState(true);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);

  const {
    setSellingType,
    sellingType,
    userData,
    setUserData,
    selectedTab,
    setSelectedTab,
  } = React.useContext(TodoContext) as TodoContextType;
  const [panierState, setPanierState] = useState<Panier>(user.panier);
  const [ProductListState, setProductListState] = useState<Product[]>(
    panierState.product
  );
  const [pizzaPrice, setPizzaPrice] = useState();

  useEffect(() => {}, []);
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View testID="PanierScreen-container-test-id" style={styles.container}>
        <View testID="panier-header-test-id" style={styles.header}>
          <PannierHeader props={pizzaPriceSize} />
        </View>
        <View testID="head-test-id" style={styles.head}>
          <HomeHead
            setModelHiddenAddress={setModelHiddenAddress}
            modelHiddenAddress={modelHiddenAddress}
          />
        </View>
        <View testID="title-test-id"  style={styles.orderTitle}>
          <AppText fontSize={22} fontWeight={700}>
            Panier
          </AppText>
          <AppText fontSize={14} fontWeight={400}>
            Order id {panierState.panierId}
          </AppText>
        </View>
        <View testID="panier-card-test-id" style={{ height: "32%", width: "100%" }}>
          <PanierContentCard ProductListState={ProductListState} />
        </View>
        <View testID="modePayement-test-id" style={{ height: "24%" }}>
          <ModePayementCard />
        </View>
        <View
        testID="btn-next-test-id"
          style={{
            height: "8%",
            justifyContent: "space-evenly",
            marginTop: 20,
          }}
        >
          <AppButton
            onPress={() => navigation.navigate("ValidPayement")}
            title={"Suivant"}
            color={themeColors.primaryColor}
            textColor={themeColors.whiteColor}
            fontSize={20}
            fontWeigth={700}
            style={styles.nextbtn}
            width="49%"
          />
        </View>
      </View>

      <View testID="modal-test-id">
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
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },

  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  orderTitle: {
    height: "10%",
    justifyContent: "center",
    alignItems: "center",
  },

  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.btnGreen,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: themeColors.btnGreen,
  },
});
