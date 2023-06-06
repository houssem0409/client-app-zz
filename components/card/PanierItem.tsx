import { View, StyleSheet, Pressable, Modal } from "react-native";
import { OnepizzaZZPriceCaluculate, pizzaCompositionData } from "../../utils";
import AppText from "../Buttons/AppText";
import { useStore } from "react-redux";
import MinusImg from "./../../assets/MinusIconItem.svg";
import PlusImg from "./../../assets/PlusIconItem.svg";
import { Store } from "redux";
import { useEffect, useState } from "react";
import Pizza from "../../utils/interfaces/Pizza";
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import DeleteIcon from "react-native-vector-icons/MaterialCommunityIcons";
import ModalSwitch from "../modals/ModalSwitch";
import ModalDeleteItem from "../modals/ModalDeleteItem";
import TrashIcon from "./../../assets/TrashIcon.svg";

interface CProd {
  prod: Pizza;
}

const PanierItem = ({ prod }: CProd) => {
  const [productQuantity, setProductQuantity] = useState<number>();
  const [deleteOneItemModal, setDeleteOneItemModal] = useState(false);
  const store = useStore() as Store;

  const doDecreaseQuantity = () => {
    try {
      const quantity = productQuantity - 1;
      setProductQuantity((productQuantity) => productQuantity - 1);
      store.dispatch({
        type: "orderSlice/updatePizzaQuantityDecrease",
        payload: { productToFind: prod, newQuantity: quantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };
  const doIncreaseQuantity = () => {
    try {
      const quantity = productQuantity + 1;
      setProductQuantity((productQuantity) => productQuantity + 1);
      store.dispatch({
        type: "orderSlice/updatePizzaQuantityIncrease",
        payload: { productToFind: prod, newQuantity: quantity },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  useEffect(() => {
    setProductQuantity(prod.quantity);
  }, []);

  const deleteOneItem = (productToFind) => {
    setDeleteOneItemModal(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <View style={styles.pizzaDescription}>
          <View
            style={{
              alignItems: "center",
              justifyContent: "flex-start",
              paddingVertical: 5,
            }}
          >
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                justifyContent: "flex-start",
              }}
            >
              {prod?.name.substring(4) == "Custum" ? (
                <AppText fontWeight={600} fontSize={18}>
                  Pizza Personaliser
                </AppText>
              ) : (
                <AppText fontWeight={600} fontSize={18}>
                  Pizza {prod?.name.substring(4)}
                </AppText>
              )}
            </View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                width: "100%",
                justifyContent: "flex-start",
                marginTop: 5,
              }}
            >
              <AppText
                fontWeight={400}
                fontSize={16}
                style={{ textAlign: "left" }}
              >
                Taille: {prod?.size}
              </AppText>
            </View>
          </View>

          <View
            style={{
              width: "50%",
              justifyContent: "flex-end",
            }}
          >
            <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AppText fontSize={16} fontWeight={600}>
                  {OnepizzaZZPriceCaluculate(prod).split(".")[0]}
                  <AppText fontSize={12} fontWeight={500}>
                    ,
                    {OnepizzaZZPriceCaluculate(prod)
                      .split(".")[1]
                      .substring(0, 3)}{" "}
                  </AppText>
                </AppText>
              </View>
              <AppText
                fontSize={10}
                fontWeight={600}
                style={{ alignSelf: "flex-start" }}
              >
                DT
              </AppText>
            </View>

            <View style={styles.quantityView}>
              <View style={styles.quantityViewWrapper}>
                <MinusImg
                  disabled={prod.quantity == 1 ? true : false}
                  onPress={() => doDecreaseQuantity()}
                />
                <AppText
                  testID="quantity-test-id"
                  fontWeight={600}
                  fontSize={18}
                  style={styles.pizzaQuatityText}
                >
                  {prod.quantity}
                </AppText>
                <PlusImg onPress={() => doIncreaseQuantity()} />
              </View>
              <Pressable
                style={{
                  height: 30,
                  width: 30,
                  borderRadius: 500,
                  backgroundColor: "#F6F2DD",
                  justifyContent: "center",
                  alignItems: "center",
                  marginLeft: 10,
                  marginVertical: 5,
                }}
                onPress={() => deleteOneItem(prod)}
              >
                <TrashIcon />
              </Pressable>
            </View>
          </View>
        </View>
        <View
          style={{
            width: WINDOW_WIDTH,
            paddingHorizontal: 15,
          }}
        >
          <AppText fontSize={12} fontWeight={400} testID="pizzaComposition">
            {pizzaCompositionData(prod)}
          </AppText>
        </View>
      </View>
      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={deleteOneItemModal}
          transparent={true}
          animationType="fade"
        >
          <ModalDeleteItem setModalSwitch={setDeleteOneItemModal} prod={prod} />
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pizzaDescription: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: WINDOW_WIDTH,
    alignSelf: "center",
    paddingHorizontal: 15,
  },
  quantityView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    marginVertical: 5,
  },
  quantityViewWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  btnquantity: {
    backgroundColor: "#F6F2DD",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
  },

  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 10,
  },
});

export default PanierItem;
