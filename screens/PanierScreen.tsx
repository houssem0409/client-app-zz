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

  function totalPrice(ProductListState: Product[]) {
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

  console.log("product list ====>", ProductListState);

  function OnepizzaPriceCaluculate(prod: Product) {
    let total: number = prod.price;
    prod.ingrediant.map((ing: Ingrediant) => {
      total = total + ing.price * ing.count;
    });
    return total;
  }

  function pizzaComposition(prod: Product) {
    const textCompo = prod.ingrediant.reduce((acc, val) => {
      if (val) {
        return acc + val.count + " X " + val.name + " ";
      }
      return acc;
    }, "");
    return textCompo;
  }

  const addQuantity = (prod: Product) => {
    console.log("adding quantity");
    console.log("prod ===>", ProductListState);

    // const p = ProductListState.map((p : Product) => {if(p.productId == prod.productId)  {  return p.quantity = p.quantity + 1 } return p.quantity } )
    // console.log("p ===>" , p);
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
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ height: "18%" }}
          >
            {ProductListState.length ? (
              ProductListState.map((prod, index) => (
                <View key={index} style={styles.pizzaDescription}>
                  <View style={{ width: "60%" }}>
                    <View
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        width: "70%",
                        justifyContent: "center",
                      }}
                    >
                      <AppText
                          fontWeight= {700}
                          fontSize={10}
                           style={{
                          marginTop: 8,
                          color: "#676767",
                      
                        }}
                      >
                        1.
                      </AppText>
                      <AppText fontWeight={700} fontSize={18} >Pizza 28 cm</AppText>
                    </View>
                    <View
                      style={{
                        marginLeft: 10,
                        width: "70%",
                        justifyContent: "center",
                      }}
                    >
                      <AppText
                      fontSize={12}
                      fontWeight={400}
                        style={{
                          width: "100%",
                          alignSelf: "flex-start",
                          marginLeft: 15,
                        }}
                      >
                        {pizzaComposition(prod)}
                      </AppText>
                    </View>
                  </View>
                  <AppText fontWeight={700} fontSize={18} >
                    {OnepizzaPriceCaluculate(prod)} DT
                  </AppText>
                  <View style={styles.quantityView}>
                    <AppButton title="-" fontWeigth={700} fontSize={18} style={styles.btnquantity}/>
                    <AppText fontWeight={700} fontSize={18} style={styles.pizzaQuatityText}>{prod.quantity}</AppText>
                    <AppButton title="+" fontWeigth={700} fontSize={18} style={styles.btnquantity}/>

                  </View>
                </View>
              ))
            ) : (
              <></>
            )}

          
          </ScrollView>
          <View style={styles.deliveryView}>
            <AppText fontSize={16} fontWeight={400} style={styles.deliveryText}>
              Delivery{" "}
            </AppText>
            <AppText
              fontSize={16}
              fontWeight={700}
              style={styles.deliveryPriceText}
            >
              3 dt
            </AppText>
          </View>
          <View
            style={{
              height: 0,
              width: "90%",
              backgroundColor: "#707070",
              borderRadius: 0.4,
              borderStyle: "solid",
              borderColor: "#707070",
              borderWidth: 0.5,
              alignSelf: "center",
              marginTop: 30,
            }}
          ></View>
          <View style={styles.ViewTotal}>
            <AppText fontWeight={700} fontSize={16} >Total</AppText>
            <AppText fontWeight={700} fontSize={16} >
              {totalPrice(ProductListState)} DT
            </AppText>
          </View>
        </View>
        <View style={{ height: "24%" }}>
          <Pressable style={styles.payerLivraisonWrapper}>
            <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
            <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
              Payer à la livraison
            </AppText>
          </Pressable>
          <Pressable style={styles.payerWalletWrapper}>
            <Checkbox value={false} color="#757575" style={styles.checkbox} />
            <AppText fontSize={14} fontWeight={700} style={styles.textPayer}>
              Payer avec votre wallet
            </AppText>
            <Pressable style={styles.Rechargebtn}>
              <AppText
                fontSize={11}
                fontWeight={700}
                style={{ lineHeight: 13 }}
              >
                Recharger
              </AppText>
            </Pressable>
          </Pressable>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              marginHorizontal: 60,
              marginTop: 5,
            }}
          >
            <IconExclamation
              name="exclamationcircle"
              color={themeColors.InsufissantSoldeColor}
              size={14}
            />
            <AppText
              fontSize={12}
              fontWeight={700}
              style={{
                color: themeColors.InsufissantSoldeColor,
                marginLeft: 8,
              }}
            >
              Solde insuffisant
            </AppText>
          </View>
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
