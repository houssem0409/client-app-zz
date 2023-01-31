import { View } from "react-native";
import AppText from "../Buttons/AppText";

const IngrediantFactureItem = ({ ing }: any) => {
  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 20,
      }}
    >
      <AppText testID="count-name-test-id" fontSize={18} fontWeight={400}>
        {ing.count} X {ing.name}
      </AppText>
      <AppText testID="price-test-id" fontSize={20} fontWeight={400}>
        {ing.price}000
      </AppText>
    </View>
  );
};

export default IngrediantFactureItem;
