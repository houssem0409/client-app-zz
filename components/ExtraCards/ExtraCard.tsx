import { useEffect, useState } from "react";
import { View, Image } from "react-native";
import { useSelector } from "react-redux";
import { API } from "../../config/baseApi";
import AppText from "../Buttons/AppText";
import FastImage from "react-native-fast-image";

const getExtraItemQuantity = (extraArray, itemName) => {
  const extraItem = extraArray.find((item) => item.name === itemName);
  return extraItem ? extraItem.quantity : 0;
};
const ExtraCard = ({ item }: any) => {
  const [myQuantity, setMyQuantity] = useState<any>();
  const [loadingImage, setLoadingImage] = useState(false);
  const extraState = useSelector(
    (state: Storage) => state.entities.basketSlice.extra
  );

  useEffect(() => {
    if (extraState.length > 0) {
      const quantity = getExtraItemQuantity(extraState, item?.name);
      setMyQuantity(quantity);
    }
  }, [extraState]);

  console.log("item name", item?.name);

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
      <View style={{ alignItems: "center", width: "100%" }}>
        {/* <Image
          style={{ height: 80, width: "100%", resizeMode: "contain" }}
          source={{ uri: `${API}/extraPhoto?extra=${item?.name}` }}
        /> */}
        {!loadingImage ? (
          <FastImage
            style={{ width: "100%", height: 80 }}
            source={{
              uri: `${API}/extraPhoto?extra=${item?.name}`,
              priority: FastImage.priority.normal,
            }}
            resizeMode={FastImage.resizeMode.contain}
            onLoad={() => {
              console.log("load image");
              setLoadingImage(true);
            }}
            onLoadEnd={() => setLoadingImage(false)}
          />
        ) : (
          <View>
            <AppText>Loading ...</AppText>
          </View>
        )}
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View style={{ width: "50%", padding: 5 }}>
          <AppText fontSize={12} fontWeight={600}>
            {item?.name}
          </AppText>
        </View>
        <View style={{ width: "50%", padding: 5, alignItems: "flex-end" }}>
          <AppText fontSize={12} fontWeight={600} color="#159B7B">
            {item?.price} DT
          </AppText>
        </View>
      </View>
    </View>
  );
};
export default ExtraCard;
