import { View, StyleSheet } from "react-native";
import Topping from "../../utils/interfaces/Topping";
import AppText from "../Buttons/AppText";

interface CIng {
  ing: Topping;
}
const IngrediantFactureItem = ({ ing }: CIng) => {
  return (
    <View style={styles.container}>
      <AppText testID="count-name-test-id" fontSize={18} fontWeight={400}>
        {ing?.quantity} X {ing?.toppingName}
      </AppText>
      {ing?.price.toString().includes(".") ? (
        <View style={styles.wrapper}>
          <View style={styles.soldContainer}>
            <AppText fontSize={16} fontWeight={600}>
              {ing?.price.toFixed(3).split(".")[0]}
              <AppText fontSize={12} fontWeight={500}>
                ,{ing?.price.toFixed(3).split(".")[1].substring(0, 3)}{" "}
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
      ) : (
        <View style={styles.wrapper}>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <AppText fontSize={16} fontWeight={600}>
              {ing?.price.toFixed(3).split(".")[0]}
              <AppText fontSize={12} fontWeight={500}>
                ,{ing?.price.toFixed(3).split(".")[1].substring(0, 3)}{" "}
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
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  wrapper: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  soldContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default IngrediantFactureItem;
