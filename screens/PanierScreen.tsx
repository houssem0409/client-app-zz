import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Pressable, Modal, TouchableOpacity } from "react-native";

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
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export const PanierScreen = ({ navigation }: any) => {
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [payement, setPayement] = useState(true);
  const [modelHiddenAddress , setModelHiddenAddress] = useState(false)

  const { setSellingType, sellingType, userData, setUserData } =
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
        totalPizza =  (totalPizza + ing.price * ing.count);
      });
      total = total + totalPizza * prod.quantity;
    });
    return total;
  }

  console.log("product list ====>" , ProductListState);
  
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
    }, "")
    return textCompo
   
    
  }

  const addQuantity = (prod : Product) => {
    console.log("adding quantity");
    console.log("prod ===>",ProductListState);
    
    
    // const p = ProductListState.map((p : Product) => {if(p.productId == prod.productId)  {  return p.quantity = p.quantity + 1 } return p.quantity } )   
    // console.log("p ===>" , p);
    setProductListState(ProductListState , )
   ProductListState.map((p) =>{
      if( p.productId == prod.productId){
        
        p.quantity = p.quantity + 1
      } 

      })
      console.log("************************************",ProductListState);
      
      
      
    
   setProductListState(ProductListState => ProductListState)
  }

     

  useEffect(() => {

  }, []);
  return (
    <View style={{ flex : 1}}>

    <View style={styles.container}>
      <View style={styles.header}>
        <PannierHeader props={pizzaPriceSize} />
      </View>
      <View style={styles.head}>
        <HomeHead  setModelHiddenAddress={setModelHiddenAddress} modelHiddenAddress={modelHiddenAddress} />
      </View>
      <View style={styles.orderTitle}>
        <Text style={styles.orderSummarytext}>Panier</Text>
        <Text style={styles.orderidText}>Order id {panierState.panierId}</Text>
      </View>
      <View style={{ height: "32%", width: "100%" }}>
        <ScrollView   showsVerticalScrollIndicator={false}
               style={{ height: "18%" }}>
          {ProductListState.length ? (
            ProductListState.map((prod, index) => (
              <View key={index} style={styles.pizzaDescription}>
                <View style={{width : "60%"}}>
                  <View
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      width: "70%",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: "700",
                        marginTop: 8,
                        color: "#676767",
                      }}
                    >
                      1.
                    </Text>
                    <Text style={styles.textPizzaSize}>Pizza 28 cm</Text>
                  </View>
                  <View
                    style={{
                      marginLeft: 10,
                      width: "70%",
                      justifyContent: "center",
                    }}
                  >

                        <Text
                          key={index}
                          style={{
                            fontSize: 12,
                            fontWeight: "400",
                            width : "100%",
                            alignSelf : "flex-start",
                            marginLeft : 15
                          }}
                        >
                          {pizzaComposition(prod)}
                        </Text>
                  
                  </View>
                </View>
                <Text style={styles.textPizzaPrice}>
                  {OnepizzaPriceCaluculate(prod)} DT
                </Text>
                <View style={styles.quantityView}>
                  <Pressable style={styles.btnquantity}>
                    <Text style={styles.pizzaQuatityText}>-</Text>
                  </Pressable>
                  <Text style={styles.pizzaQuatityText}>{prod.quantity}</Text>
                  <Pressable style={styles.btnquantity}>
                    <Text style={styles.pizzaQuatityText} onPress={() => addQuantity(prod) }>+</Text>
                  </Pressable>
                </View>
              </View>
            ))
          ) : (
            <></>
          )}

          {/* <View style={styles.pizzaDescription}>
            <View>
              <View style={{ display: "flex", flexDirection: "row" }}>
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "700",
                    marginTop: 8,
                    color: "#676767",
                  }}
                >
                  2.
                </Text>
                <Text style={styles.textPizzaSize}>Pizza 28 cm</Text>
              </View>
              <Text style={{ fontSize: 12, fontWeight: "400", marginLeft: 10 }}>
                Thon , Pepperoni , Scalope
              </Text>
            </View>
            <Text style={styles.textPizzaPrice}>16.200</Text>
            <View style={styles.quantityView}>
              <Pressable style={styles.btnquantity}>
                <Text style={styles.pizzaQuatityText}>-</Text>
              </Pressable>
              <Text style={styles.pizzaQuatityText}>1</Text>
              <Pressable style={styles.btnquantity}>
                <Text style={styles.pizzaQuatityText}>+</Text>
              </Pressable>
            </View>
          </View> */}
        </ScrollView>
        <View style={styles.deliveryView}>
          <Text style={styles.deliveryText}>Delivery </Text>
          <Text style={styles.deliveryPriceText}>3 dt</Text>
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
          <Text style={styles.TotalText}>Total</Text>
          <Text style={styles.TotalTextNumber}>
            {totalPrice(ProductListState)} DT
          </Text>
        </View>
      </View>
      <View style={{ height: "24%" }}>
        <Pressable style={styles.payerLivraisonWrapper}>
          <Checkbox value={true} color="#0B7849" style={styles.checkbox} />
          <Text style={styles.textPayer}>Payer à la livraison</Text>
        </Pressable>
        <Pressable style={styles.payerWalletWrapper}>
          <Checkbox value={false} color="#757575" style={styles.checkbox} />
          <Text style={styles.textPayer}>Payer avec votre wallet</Text>
          <Pressable style={styles.Rechargebtn}>
            <Text style={{ fontSize: 11, fontWeight: "700", lineHeight: 13  }}>
              Recharger
            </Text>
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
          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: themeColors.InsufissantSoldeColor,
              marginLeft: 8,
            }}
          >
            Solde insuffisant
          </Text>
        </View>
      </View>
      <View
        style={{ height: "8%", justifyContent: "space-evenly", marginTop: 20 }}
      >
         <AppButton
             onPress={() => navigation.navigate("ValidPayement")}
              title={"Suivant" }
              color={themeColors.primaryColor}
              textColor={themeColors.TextColor}
              fontSize={20}
              fontWeigth={700}
              style={styles.nextbtn}
              width="49%"
            />
        
        {/* <Pressable
          style={styles.nextbtn}
          onPress={() => navigation.navigate("ValidPayement")}
        >
          <Text style={styles.textnextbtn}>Suivant</Text>
        </Pressable> */}
      </View>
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
    fontWeight: "400",
    color: themeColors.validPayement,
  },
  deliveryPriceText: {
    fontSize: 16,
    fontWeight: "700",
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
    fontWeight: "700",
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
    fontWeight: "700",
    lineHeight: 24,
  },
});
