import { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { useSelector } from "react-redux";
import { getExtraImage } from "../../utils";
import AppText from "../Buttons/AppText";
const getExtraItemQuantity = (extraArray, itemName) => {
  const extraItem = extraArray.find((item) => item.name === itemName);
  return extraItem ? extraItem.quantity : 0;
};
const ExtraCard = ({ item }: any) => {
  const [myQuantity, setMyQuantity] = useState<any>();
  const extraState = useSelector(
    (state: Storage) => state.entities.basketSlice.extra
  );

  useEffect(() => {
    if (extraState.length > 0) {
      const quantity = getExtraItemQuantity(extraState, item?.name);
      setMyQuantity(quantity);
    }
  }, [extraState]);

  return (
    <View style={{ height: "100%", justifyContent: "center" }}>
      {myQuantity > 0 ? (
        <View
          style={{
            height: 22,
            paddingHorizontal: 5,
            backgroundColor: "#FEBF3F",
            position: "absolute",
            borderRadius: 4,
            right: 4,
            top: "15%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AppText>{myQuantity}</AppText>
        </View>
      ) : null}
      <View style={{ alignItems: "center" }}>
        <Image source={getExtraImage(item?.name)} />
      </View>
    </View>
  );
};
export default ExtraCard;
