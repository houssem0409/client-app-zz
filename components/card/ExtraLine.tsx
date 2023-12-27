import { useState } from "react";
import { Modal, Pressable, View, StyleSheet } from "react-native";
import { useStore } from "react-redux";
import { Store } from "redux";
import AppText from "../Buttons/AppText";
import ModalDeleteItem from "../modals/ModalDeleteItem";
import MinusImg from "./../../assets/MinusIconItem.svg";
import PlusImg from "./../../assets/PlusIconItem.svg";
import TrashIcon from "./../../assets/TrashIcon.svg";

const ExtraLine = ({ ext }: any) => {
  const [deleteExtraModal, setDeleteExtraModal] = useState(false);

  const store = useStore() as Store;

  const doAddExtraQuantity = (item) => {
    try {
      store.dispatch({
        type: "orderSlice/addExtra",
        payload: { item },
      });
    } catch (error) {
      console.log("errorrrr --------", error);
    }
  };

  const doDecreaseQuantity = (name) => {
    try {
      store.dispatch({
        type: "orderSlice/decreaseQuantityExtra",
        payload: { name: name },
      });
    } catch (error) {
      console.log("errorrrr -------", error);
    }
  };
  const deleteExtra = () => {
    setDeleteExtraModal(true);
  };

  return (
    <View>
      <View style={styles.extraLineContainer}>
        <View style={styles.extraNameContainer}>
          <View style={styles.extraNameTxtWrapper}>
            <AppText
              style={{ lineHeight: 24, textAlign: "left" }}
              numberOfLines={1}
              fontSize={16}
              fontWeight={400}
            >
              {ext?.name}
            </AppText>
          </View>
          <View style={styles.priceContainer}>
            <View style={styles.priceWrapper}>
              <AppText fontSize={16} fontWeight={600}>
                {ext.price}
                <AppText fontSize={12} fontWeight={500}>
                  , 000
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
        </View>
        <View style={styles.btnsWrapper}>
          <View style={styles.btnsContainer}>
            <View style={styles.btnsIncrease}>
              <View style={styles.btnsIncreaseWrapper}>
                <MinusImg
                  disabled={ext.quantity == 1 ? true : false}
                  onPress={() => doDecreaseQuantity(ext?.name)}
                />
                <AppText
                  testID="quantity-test-id"
                  fontWeight={600}
                  fontSize={18}
                  style={{ marginHorizontal: 15 }}
                >
                  {ext.quantity}
                </AppText>

                <PlusImg onPress={() => doAddExtraQuantity(ext)} />
              </View>
              <Pressable
                style={{
                  width: "20%",
                  height: 30,
                }}
                onPress={() => deleteExtra()}
              >
                <TrashIcon />
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={deleteExtraModal}
          transparent={true}
          animationType="fade"
        >
          <ModalDeleteItem
            setModalSwitch={setDeleteExtraModal}
            prod={ext}
            isExtra={true}
          />
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  extraLineContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  extraNameContainer: {
    width: "60%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 10,
  },
  extraNameTxtWrapper: {
    width: "60%",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  priceWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  btnsContainer: {
    width: "100%",
    justifyContent: "flex-end",
    height: 30,
    alignItems: "flex-end",
    paddingRight: 5,
  },
  btnsWrapper: {
    width: "40%",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingRight: 15,
  },
  btnsIncrease: {
    width: "50%",
    height: 30,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  btnsIncreaseWrapper: {
    width: "80%",
    height: 30,
    flexDirection: "row",
    justifyContent: "flex-end",
    marginRight: 10,
  },
});
export default ExtraLine;
