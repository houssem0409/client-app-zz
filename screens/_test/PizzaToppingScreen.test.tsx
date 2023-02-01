import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";

import { PizzaToppingScreen } from "../PizzaToppingScreen";

describe("PizzaToppingScreen Screen", () => {
  it("renders same snapShot", async () => {
    const { getByTestId } = render(<PizzaToppingScreen />);

    const container = getByTestId("Pizza-topping-container-test-id");
    const header = getByTestId("Pizza-topping-header-test-id");
    const head = getByTestId("Pizza-topping-head-test-id");
    const composition = getByTestId("Pizza-topping-pizza-composition-test-id");
    const ingrediantsSettings = getByTestId(
      "Pizza-topping-ingrediants-settings-test-id"
    );
    const modalEditAddress = getByTestId(
      "Pizza-topping-edit-address-modal-test-id"
    );
    const modalFavorite = getByTestId("Pizza-topping-favorite-modal-test-id");

    expect(container).toBeTruthy;
    expect(header).toBeTruthy;
    expect(head).toBeTruthy;
    expect(modalFavorite).toBeTruthy;
    expect(modalEditAddress).toBeTruthy;
    expect(composition).toBeTruthy;
    expect(ingrediantsSettings).toBeTruthy;
  });
});
