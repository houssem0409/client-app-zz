import { View } from "react-native";
import Topping from "../../utils/interfaces/Topping";
import AppText from "../Buttons/AppText";

interface CIng {
  ing : Topping
}
const IngrediantFactureItem = ({ ing }: CIng) => {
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
        {ing?.quantity} X {ing?.toppingName}
      </AppText>
      {ing?.price.toString().includes(".") ? (

      <AppText testID="price-test-id" fontSize={20} fontWeight={400}>
        {ing?.price}00
      </AppText>

      ): (
        <AppText testID="price-test-id" fontSize={20} fontWeight={400}>
        {ing?.price}.000
      </AppText>
        
      )}
    </View>
  );
};

export default IngrediantFactureItem;
