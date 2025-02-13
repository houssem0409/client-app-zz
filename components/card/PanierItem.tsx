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
import ModalDeleteItem from "../modals/ModalDeleteItem";
import TrashIcon from "./../../assets/TrashIcon.svg";
import { themeColors } from "../../utils/Theme/Colors";
import { useIsFocused } from "@react-navigation/native";

interface CProd {
  prod: Pizza;
}

const PanierItem = ({ prod, loadingPayement }: any) => {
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

  const deleteOneItem = () => {
    setDeleteOneItemModal(true);
  };

  const isFocused = useIsFocused();

  console.log("prod" , prod?.name);
  
  useEffect(() => {
    if (isFocused) {
      setDeleteOneItemModal(false);
    }
  }, [isFocused]);
  return (
    <View>
      <View>
        <View style={styles.pizzaDescription}>
          <View style={styles.pizzaNameAndDescriptionContainer}>
            <View style={styles.pizzaNameContainer}>
              <AppText fontWeight={600} fontSize={18}>
                 {prod.name}
              </AppText>
            </View>
            <View style={styles.pizzaDescriptionContainer}>
              <AppText
                fontWeight={400}
                fontSize={16}
                style={{ textAlign: "left" }}
              >
                Taille: {prod?.size}
              </AppText>
            </View>
          </View>

          <View style={styles.pizzaDetailContainer}>
            <View style={styles.pizzaSoldContainer}>
              <View style={styles.pizzaSoldContent}>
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
            </View>

            <View style={styles.quantityView}>
              <View style={styles.quantityViewWrapper}>
                <MinusImg
                  disabled={prod.quantity == 1 ? true : false}
                  onPress={() =>
                    loadingPayement ? () => {} : doDecreaseQuantity()
                  }
                />
                <AppText
                  testID="quantity-test-id"
                  fontWeight={600}
                  fontSize={18}
                  style={styles.pizzaQuatityText}
                >
                  {prod.quantity}
                </AppText>
                <PlusImg
                  onPress={() =>
                    loadingPayement ? () => {} : doIncreaseQuantity()
                  }
                />
              </View>
              <Pressable
                style={styles.trashBtnStyle}
                onPress={() => deleteOneItem()}
                disabled={loadingPayement}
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
          <ModalDeleteItem
            setModalSwitch={setDeleteOneItemModal}
            prod={prod}
            isExtra={false}
          />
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
    backgroundColor: themeColors.primaryGray,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 500,
  },

  pizzaQuatityText: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 10,
  },
  pizzaNameAndDescriptionContainer: {
    alignItems: "center",
    justifyContent: "flex-start",
    paddingVertical: 5,
    maxWidth: "40%",
  },
  pizzaNameContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "flex-start",
  },
  pizzaDescriptionContainer: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "flex-start",
    marginTop: 5,
    maxWidth: 150,
  },
  pizzaDetailContainer: {
    width: "50%",
    justifyContent: "flex-end",
  },
  pizzaSoldContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  pizzaSoldContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  trashBtnStyle: {
    height: 30,
    width: 30,
    borderRadius: 500,
    backgroundColor: themeColors.primaryGray,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    marginVertical: 5,
  },
});

export default PanierItem;
