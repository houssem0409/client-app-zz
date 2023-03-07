import { Text, View } from "react-native";
import { Ingrediant } from "../../utils/mock/PizzaClientDataList";
import AppText from "../Buttons/AppText";
import IngrediantFactureItem from "./IngrediantFactureItem";

const FactureCardItem = ({ pizza }: any) => {
  return (
    <View style={{ paddingTop: 30 }}>
      <View style={{ flexDirection: "row", marginLeft: 5 }}>
        {pizza.quantity > 1 ? (
          <Text
            testID="quantity-test-id"
            style={{ justifyContent: "center", alignSelf: "center" }}
          >
            {pizza.quantity} X
          </Text>
        ) : (
          <></>
        )}
        <AppText fontSize={18} fontWeight={400} style={{ marginLeft: 10 }}>
          Pizza 28 cm
        </AppText>
      </View>
      <View testID="detail-content-test-id" style={{ marginTop: 10 }}>
        <AppText fontSize={14} fontWeight={400} style={{ marginLeft: 20 }}>
          Topping :
        </AppText>
        {  pizza.ingrediant.length > 0 ? pizza.ingrediant.map((ing: Ingrediant, index: any) => (
          <View testID="list-ingrediants-test-id" key={index}>
            <IngrediantFactureItem ing={ing} />
          </View>
        )) : <></>}
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 20,
          }}
        >
          <AppText fontSize={18} fontWeight={400}>
            Pepperoni
          </AppText>
          <AppText fontSize={20} fontWeight={400}>
            2500
          </AppText>
        </View>
      </View>
      <View testID="extra-topping-test-id" style={{ marginTop: 10 }}>
        <AppText fontSize={14} fontWeight={400} style={{ marginLeft: 20 }}>
          Extra Topping :
        </AppText>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 20,
          }}
        >
          <AppText fontSize={18} fontWeight={400}>
            Scalope
          </AppText>
          <AppText fontSize={20} fontWeight={400}>
            8000
          </AppText>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 20,
          }}
        ></View>
      </View>
    </View>
  );
};

export default FactureCardItem;
