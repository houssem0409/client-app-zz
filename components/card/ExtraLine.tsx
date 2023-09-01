import { View } from "react-native";
import { useStore } from "react-redux";
import { Store } from "redux";
import AppText from "../Buttons/AppText";
import MinusImg from "./../../assets/MinusIconItem.svg";
import PlusImg from "./../../assets/PlusIconItem.svg";
import TrashIcon from "./../../assets/TrashIcon.svg";

const ExtraLine = ({ ext }: any) => {
  const store = useStore() as Store;

  const doAddExtraQuantity = (item) => {
    try {
      store.dispatch({
        type: "orderSlice/addExtra",
        payload: { item },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  };

  const doDecreaseQuantity = (name) => {
    try {
      store.dispatch({
        type: "orderSlice/decreaseQuantityExtra",
        payload: { name :name },
      });
    } catch (error) {
      console.log("errorrrr ------------------------------------", error);
    }
  }

  return (
    <View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 15,
          paddingVertical: 10,
        }}
      >
        <View
          style={{
            width: "60%",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <AppText>{ext?.name}</AppText>
        </View>
        <View
          style={{
            width: "40%",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            paddingRight: 15,
          }}
        >
          <AppText>{ext?.price} DT</AppText>
        </View>
      </View>
      <View
        style={{
          width: "100%",
          justifyContent: "flex-end",
          height: 30,
          alignItems: "flex-end",
          paddingRight: 5,
        }}
      >
        <View
          style={{
            width: "50%",
            height: 30,
            flexDirection: "row",

            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              width: "80%",
              height: 30,
              flexDirection: "row",
              justifyContent: "flex-end",
              marginRight: 10,
            }}
          >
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
          <View
            style={{
              width: "20%",
              height: 30,
            }}
          >
            <TrashIcon />
          </View>
        </View>
      </View>
    </View>
  );
};
export default ExtraLine;
