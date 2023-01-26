import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  Modal,
  TouchableOpacity,
} from "react-native";

import Checkbox from "expo-checkbox";
import { themeColors } from "../utils/Theme/Colors";

import { Dimensions } from "react-native";
import HomeHead from "../components/headers/HomeHead";
import IconExclamation from "react-native-vector-icons/AntDesign";
import { ScrollView } from "react-native-gesture-handler";
import PannierHeader from "../components/headers/PannierHeader";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { Ingrediant, Panier, Product } from "../utils/mock/PizzaClientDataList";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import AppButton from "../components/Buttons/AppButton";
import AppText from "../components/Buttons/AppText";
import Footer from "../components/footer/Footer";
import ModePayementCard from "../components/card/ModePayementCard";
import PanierContentCard from "../components/card/PanierContentCard";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export const PanierScreen = ({ navigation }: any) => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [payement, setPayement] = useState(true);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);

  const { setSellingType, sellingType, userData, setUserData , selectedTab , setSelectedTab} =
    React.useContext(TodoContext) as TodoContextType;
  const [panierState, setPanierState] = useState<Panier>(userData.panier);
  const [ProductListState, setProductListState] = useState<Product[]>(
    panierState.product
  );
  const [pizzaPrice, setPizzaPrice] = useState();

  const totalPrice = (ProductListState: Product[]) => {
    let total: number = 0;
    ProductListState.map((prod: Product) => {
      let totalPizza: number = prod.price;
      prod.ingrediant.map((ing: Ingrediant) => {
        totalPizza = totalPizza + ing.price * ing.count;
      });
      total = total + totalPizza * prod.quantity;
    });
    return total;
  }


  const OnepizzaPriceCaluculate = (prod: Product) => {
    let total: number = prod.price;
    prod.ingrediant.map((ing: Ingrediant) => {
      total = total + ing.price * ing.count;
    });
    return total;
  }

  const pizzaComposition = (prod: Product) => {
    const textCompo = prod.ingrediant.reduce((acc, val) => {
      if (val) {
        return acc + val.count + " X " + val.name + " ";
      }
      return acc;
    }, "");
    return textCompo;
  }

  const addQuantity = (prod: Product) => {

    setProductListState(ProductListState);
    ProductListState.map((p) => {
      if (p.productId == prod.productId) {
        p.quantity = p.quantity + 1;
      }
    });

    setProductListState((ProductListState) => ProductListState);
  };

  useEffect(() => {}, []);
  return (
    <View style={{ flex: 1 , backgroundColor : "white" }}>
      <View style={styles.container}>
        <View style={styles.header}>
          <PannierHeader props={pizzaPriceSize} />
        </View>
        <View style={styles.head}>
          <HomeHead
            setModelHiddenAddress={setModelHiddenAddress}
            modelHiddenAddress={modelHiddenAddress}
          />
        </View>
        <View style={styles.orderTitle}>
          <AppText fontSize={22} fontWeight={700} >Panier</AppText>
          <AppText fontSize={14} fontWeight={400}>
            Order id {panierState.panierId}
          </AppText>
        </View>
        <View style={{ height: "32%", width: "100%" }}>
          <PanierContentCard ProductListState={ProductListState}  />
        </View>
        <View style={{ height: "24%" }}>
         <ModePayementCard/>
        </View>
        <View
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
            textColor={themeColors.TextColor}
            fontSize={20}
            fontWeigth={700}
            style={styles.nextbtn}
            width="49%"
          />
        </View>
      </View>
        <View style={{height : "10%" }}>
        <Footer setSelectedTab={setSelectedTab}/>
        </View>
      <View>
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <ModalEditAddress
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "90%",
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
  orderSummarytext: {
    fontSize: 22,
    fontWeight: "700",
  },
  orderidText: {
    fontSize: 14,
    fontWeight: "400",
  },
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
    width: "100%",
  },
  quantityView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "25%",
  },
  btnquantity: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
  },
  textPizzaSize: {
    fontSize: 18,
    fontWeight: "700",
  },
  textPizzaPrice: {
    fontSize: 18,
    fontWeight: "700",
  },
  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
  },
  deliveryView: {
    display: "flex",
    flexDirection: "row",
    width: "75%",
    justifyContent: "space-between",
    paddingLeft: 15,
    paddingRight: 50,
    paddingTop: 8,
  },
  deliveryText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  deliveryPriceText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  ViewTotal: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  TotalText: {
    fontSize: 16,
    fontWeight: "400",
    color: themeColors.TextColor,
  },
  TotalTextNumber: {
    fontSize: 20,
    color: themeColors.TextColor,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 15,
    backgroundColor: " #1CC87E",
    marginRight: 20,
    marginLeft: 10,
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "black",
  },
  payerLivraisonWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: themeColors.secondaryColor,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: "5%",
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  textPayer: {
    fontSize: 14,
    fontWeight: "700",
  },
  payerWalletWrapper: {
    height: 50,
    width: "85%",
    backgroundColor: "#F6F6F6",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 5,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "black",
  },
  Rechargebtn: {
    height: 27,
    width: 83,
    backgroundColor: themeColors.secondaryColor,
    borderRadius: 6,
    borderStyle: "solid",
    borderColor: "#707070",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "10%",
  },
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
  textnextbtn: {
    fontSize: 20,
    lineHeight: 24,
  },
});
