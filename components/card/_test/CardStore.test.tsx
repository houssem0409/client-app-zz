import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { store1 } from "../../../utils/mock/IngrediantFakeData";
import CardStore from "../CardStore";

describe("PanierItem", () => {
  it("renders the correct store info", () => {
    const { getByTestId } = render(<CardStore currentStore={store1} />);

    const wrapper = getByTestId("store-Card-test-id");
    const nameStore = getByTestId("store-name-test-id");
    const address = getByTestId("store-address-test-id");
    expect(wrapper).toBeTruthy()
    expect(nameStore.props.children).toBe(store1.name);
    expect(address.props.children).toBe(store1.address);
  });
});
