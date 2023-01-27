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



describe("PanierItem", () => {
  it("renders the correct pizza composition and price", () => {
    const { getByTestId } = render(<PanierItem prod={product1} />);

    const quantity = getByTestId("quantity-test-id");
    const price = getByTestId("price-test-id");
    const composition = getByTestId("pizzaComposition");
    expect(quantity.props.children).toBe(product1.quantity);
    expect(price.props.children[0]).toBe(OnepizzaPriceCaluculate(product1));
    expect(composition.props.children).toBe(pizzaComposition(product1));
  });
});
