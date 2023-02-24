import React, { useEffect, useState } from "react";
import { Text, StyleSheet, View, Pressable, Modal } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import DefaultPizza from "./DefaultPizza";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";
import PizzaDetailImage from "./PizzaDetailImage";
import { NavigationContext } from "@react-navigation/native";
import { isAuthenticated, pizzaCompositionData, totalPrice } from "../../utils";
import { getPizzaBySize, getProfileInfo } from "../../services/User.service";
import { useStore } from "react-redux";
import { Store } from "redux";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { addOrder } from "../../services/Order.service";
import ModalNotification from "../modals/ModalNotification";
const DefaultPizzaCommande = ({
  setModalHidden,
  setState,
  setPrepare,
  myQuantity,
  setMyQuantity,
  setPizzaSize,
  pizzaSize,
  modalhidden,
  selectedPizza,
  setSelectedPizza,
}: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [payement, setPayement] = useState(true);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [selectedAddress, setSelectedAddress] = useState<any>([]);
  const store = useStore() as Store;

 const [showSuccess , setShowSuccess] = useState(false)
  const [pizzaPrice, setPizzaPrice] = useState();
  const [successOrder, setSuccessOrder] = useState(false);


  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");

    getProfileInfo(phone)
      .then((response) => {
        if (response.success) {
          setProfileInfo(response.content.client);
          setSelectedAddress(
            response.content.client.adresses?.find(
              (addrs) => addrs.isSelected == true
            )
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  console.log("selected pizza",selectedPizza);
  
  const doAddOrder = () => {
    if (typeof selectedPizza == "object") {
    selectedPizza.quantity = myQuantity
    try {
      store.dispatch({
        type: "basketSlice/add",
        payload: { selectedPizza },
      });
      setModalHidden(false);
      navigation.navigate("PizzaOrder",  selectedPizza );
    } catch (error) {
      console.log("error redux store", error);
    }
  }
  };


  const doGetSmallType = () => {
    setPizzaSize("Small");
    getPizzaBySize(selectedPizza.name, "Small").then((response) => {
      if (response.success) {
        response.content.pizzas.quantity = 1

        setSelectedPizza(response.content.pizzas);
      }
    }).catch(error => {
      console.log(error);
  })
  };
  const doGetMediumType = () => {
    setPizzaSize("Medium");
    getPizzaBySize(selectedPizza.name, "Medium").then((response) => {
      if (response.success) {
        response.content.pizzas.quantity = 1

        setSelectedPizza(response.content.pizzas);
      }
    }).catch(error => {
      console.log(error);
  })
  };
  const doGetLargeType = () => {
    setPizzaSize("Large");
    getPizzaBySize(selectedPizza.name, "Large").then((response) => {
      if (response.success) {
        response.content.pizzas.quantity = 1
        setSelectedPizza(response.content.pizzas);
      }
    }).catch(error => {
      console.log(error);
  })
  };
  const personaliserAction = () => {
    
    if (typeof selectedPizza == "object") {
      
      selectedPizza.quantity = myQuantity
      setSelectedPizza(selectedPizza)
      try {
        store.dispatch({
          type: "basketSlice/add",
          payload: { selectedPizza },
        });
        setModalHidden(false);
        navigation.navigate("PizzaSize",  selectedPizza );
      } catch (error) {
        console.log("error redux store", error);
      }
    }
  };

  useEffect(() => {
    setPizzaSize("Medium");
    personaliserAction()
    doGetProfileInfo();
    if (isAuthenticated) {
      doGetProfileInfo().then(() => {});

      setSelectedAddress(
        profileInfo.adresses.find((addr) => addr.isSelected == true)
      );
    }
  }, []);
  // useEffect(() => {
  //   setPizzaSize("Medium");
  //   personaliserAction()
  // }, []);

  return (
    <Modal
      visible={modalhidden}
      transparent={true}
      animationType="fade"
      testID="ModalPicker"
    >
      <View
        testID="ModalbackgroundTouch"
        style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      >
          {showSuccess && (
        <ModalNotification
          message=""
          title="order passed successfuly :D ! "
          setShowSuccess={setShowSuccess}
        />
      )}
        <View testID="container-test-id" style={[styles.container]}>
          <Pressable
            style={styles.closebtn}
            onPress={() => {
              setModalHidden(false);
              setPizzaSize("Medium");
            }}
          >
            <Icon name="close" />
          </Pressable>
          <View style={styles.defaultpizzawrapper}>
            <PizzaDetailImage selectedPizza={selectedPizza} />
          </View>
          <View style={styles.pizzaDetails}>
            <AppText fontSize={16} fontWeight={700}>
              Pizza {selectedPizza.name?.substring(4)}
            </AppText>
            <View style={styles.ViewPizzaQuantity}>
              <AppButton
                testID="minus-btn-test-id"
                onPress={() => {
                  setMyQuantity((newQuantity) => myQuantity - 1);
                }}
                title={"-"}
                color={themeColors.primaryGray}
                textColor={themeColors.TextColor}
                fontSize={18}
                fontWeigth={700}
                style={styles.moinsBtn}
                width="49%"
              />
              <AppText fontSize={18} fontWeight={700}>
                {myQuantity}
              </AppText>
              <AppButton
                testID="maximus-btn-test-id"
                onPress={() => {
                  setMyQuantity((newQuantity) => myQuantity + 1);
                }}
                title={"+"}
                color={themeColors.yellowGold}
                textColor={themeColors.TextColor}
                fontSize={18}
                fontWeigth={700}
                style={styles.moinsBtn}
                width="49%"
              />
            </View>
          </View>
          <View style={{ marginLeft: 25, marginTop: 10 }}>
            <Text style={styles.descriptionText}>
              {pizzaCompositionData(selectedPizza)}
            </Text>
          </View>
          <View style={styles.pizzaSelectSizePersonaliserView}>
            <Pressable style={styles.smallMediumLargebtn}>
              <Pressable
                testID="S-btn-test-id"
                hitSlop={20}
                onPress={() => doGetSmallType()}
              >
                <Text style={styles.smlText}>S</Text>
              </Pressable>
              <Pressable
                testID="M-btn-test-id"
                hitSlop={20}
                onPress={() => doGetMediumType()}
              >
                <Text style={styles.smlText}>M</Text>
              </Pressable>
              <Pressable
                testID="L-btn-test-id"
                hitSlop={20}
                onPress={() => doGetLargeType()}
              >
                <Text style={styles.smlText}>L</Text>
              </Pressable>
            </Pressable>
            <Pressable
              style={styles.personaliserBtn}
              onPress={() => 
                personaliserAction()
              }
            >
              <Text style={styles.personaliserText}>Personaliser</Text>
            </Pressable>
            <View
              style={[
                pizzaSize == "Small" && { marginLeft: 10 },
                pizzaSize == "Medium" && { marginLeft: 57 },
                pizzaSize == "Large" && { marginLeft: 100 },
                styles.sizeSelector,
              ]}
            >
              <Text style={styles.smlText}>{pizzaSize?.substring(0, 1)}</Text>
            </View>
          </View>
          <View style={styles.priceView}>
            <Text style={styles.priceText}>{selectedPizza.Price} DT</Text>
            <Pressable style={styles.commanderBtn} onPress={() => doAddOrder()}>
              <Text style={styles.commanderText}>Commander</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "70%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "75%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
  },
  closebtn: {
    height: 25,
    width: 25,
    justifyContent: "center",
    alignSelf: "flex-end",
    borderRadius: 12,
    alignItems: "center",
  },
  defaultpizzawrapper: { height: 100, width: "100%" },
  pizzaDetails: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginLeft: 20,
  },
  pizzaTitle: { fontSize: 16, fontWeight: "700" },
  ViewPizzaQuantity: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "30%",
  },

  plusBtn: {
    height: 20,
    width: 20,
    backgroundColor: themeColors.primaryColor,
    borderRadius: 10,
  },
  moinsBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  plusBtnText: {
    justifyContent: "center",
    alignSelf: "center",
    fontSize: 14,
    fontWeight: "700",
  },
  descriptionText: { fontSize: 12, fontWeight: "400" },
  pizzaSelectSizePersonaliserView: {
    height: 50,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  smallMediumLargebtn: {
    height: 34,
    width: "30%",
    backgroundColor: "#FFF8EF",
    marginLeft: 20,
    borderRadius: 22,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 10,
    paddingRight: 10,
  },
  smlText: { fontSize: 14, fontWeight: "700" },
  sizeSelector: {
    height: 37,
    width: 37,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    borderColor: "#FBDEB9",
    borderStyle: "solid",
    borderWidth: 1,
  },
  personaliserBtn: {
    height: 27,
    width: 94,
    backgroundColor: themeColors.personaliserColor,
    marginRight: 25,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    borderWidth : 1,
    borderColor : "#FEBF3F",

  },
  personaliserText: { fontSize: 11, fontWeight: "700" },
  priceView: {
    height: 60,
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  priceText: { fontWeight: "700", fontSize: 24, marginLeft: 25 },
  commanderBtn: {
    height: 48,
    width: 202,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 6,
    borderStyle: "solid",
    justifyContent: "center",
    alignItems: "center",
  },
  commanderText: {
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
    color: themeColors.TextColor,
  },
  moinsBtn: {
    height: 22,
    width: 22,
    backgroundColor: themeColors.yellowGold,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
export default DefaultPizzaCommande;
