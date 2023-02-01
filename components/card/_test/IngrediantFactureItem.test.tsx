import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";

import { product1 } from "../../../utils/mock/IngrediantFakeData";
import IngrediantFactureItem from "../IngrediantFactureItem";

describe("PanierItem", () => {
  it("renders the correct pizza composition and price", () => {
    const { getByTestId, getAllByTestId } = render(
      <IngrediantFactureItem ing={product1.ingrediant[0]} />
    );

    const countname = getByTestId("count-name-test-id");
    const price = getAllByTestId("price-test-id");

    expect(countname).toBeTruthy();
    expect(price).toBeTruthy();
  });
  it("render the exact number of ingrediants items ", () => {
    const { getByTestId, getAllByTestId } = render(
      <IngrediantFactureItem ing={product1.ingrediant[0]} />
    );

    const countname = getByTestId("count-name-test-id");
    const price = getByTestId("price-test-id");
    expect(
      `${countname.props.children[0]} X ${countname.props.children[2]}`
    ).toBe(`${product1.ingrediant[0].count} X ${product1.ingrediant[0].name}`);
    expect(price.props.children[0]).toBe(product1.ingrediant[0].price);
  });
});
