import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { View, StyleSheet } from "react-native";
import { OnepizzaPriceCaluculate, pizzaComposition } from "../../../utils";

import PanierItem from "../PanierItem";
import { product1 } from "../../../utils/mock/IngrediantFakeData";
import FactureCardItem from "../FactureCardItem";

describe("PanierItem", () => {
  it("renders the correct pizza composition and price", () => {
    const { getByTestId ,getAllByTestId } = render(<FactureCardItem pizza={product1} />);

    const quantity = getByTestId("quantity-test-id");
    const list = getAllByTestId("list-ingrediants-test-id");
    const details = getByTestId("detail-content-test-id");
    const extraTopping = getByTestId("extra-topping-test-id");

    expect(quantity).toBeTruthy();
    expect(details).toBeTruthy();
    expect(extraTopping).toBeTruthy()
    expect(list).toBeTruthy()

});
  it("render the exact number of ingrediants items " , () => {
    const { getByTestId ,getAllByTestId } = render(<FactureCardItem pizza={product1} />);
    const list = getAllByTestId("list-ingrediants-test-id");

    expect(list.length).toBe(product1.ingrediant.length);

  })
});
