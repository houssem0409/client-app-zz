import { View } from "react-native";
import Pizza from "../../utils/interfaces/Pizza";
import Topping from "../../utils/interfaces/Topping";
import AppText from "../Buttons/AppText";
import IngrediantFactureItem from "./IngrediantFactureItem";
import {
  OnepizzaZZPriceCaluculate,
} from "../../utils";

interface CPizza {
  pizza: Pizza;
}
import React from "react";


const FactureCardItem = ({ pizza }: CPizza) => {
  return (
    <View style={{ paddingTop: 30 }}>
      <View style={{ flexDirection: "row", marginLeft: 5 }}>
        {pizza?.quantity > 1 ? (
          <AppText
            testID="quantity-test-id"
            fontWeight={400}
            fontSize={16}
            style={{ justifyContent: "center", alignSelf: "center" }}
          >
            {pizza.quantity} X
          </AppText>
        ) : (
          <></>
        )}
        <AppText fontSize={18} fontWeight={400} style={{ marginLeft: 10 }}>
         {pizza?.name} {pizza?.size}
        </AppText>
      </View>
      <View testID="detail-content-test-id" style={{ marginTop: 10 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <AppText fontSize={14} fontWeight={400} style={{ marginLeft: 20 }}>
            prix de base
          </AppText>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              paddingRight: 20,
            }}
          >
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <AppText fontSize={16} fontWeight={600}>
                {pizza?.doughPrice.toFixed(3).split(".")[0]}
                <AppText fontSize={12} fontWeight={500}>
                  ,{pizza?.doughPrice.toFixed(3).split(".")[1].substring(0, 3)}{" "}
                </AppText>
              </AppText>
            </View>
          </View>
        </View>
        <AppText fontSize={14} fontWeight={400} style={{ marginLeft: 20 }}>
          Topping :
        </AppText>
        {pizza?.toppings.length > 0 ? (
          pizza?.toppings.map((ing: Topping, index: any) => (
            <View testID="list-ingrediants-test-id" key={index}>
              <IngrediantFactureItem ing={ing} />
            </View>
          ))
        ) : (
          <></>
        )}
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingLeft: 20,
          paddingRight: 20,
        }}
      >
        <AppText>totale :</AppText>
        <AppText>{OnepizzaZZPriceCaluculate(pizza)}</AppText>
      </View>
    </View>
  );
};

export default FactureCardItem;
