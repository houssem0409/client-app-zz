
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { PizzaDefaultScreen } from "../PizzaDefaultScreen";
import { PizzaOrderScreen } from "../PizzaOrderScreen";


describe("DefaultPizza Screen", () => {
    it("renders same snapShot", async () => {
        const {getByTestId } = render(<PizzaOrderScreen  />);
        
        const container = getByTestId("Pizza-order-screen-container-test-id")
        const header = getByTestId("Pizza-order-screen-header-test-id")
        const head = getByTestId("Pizza-order-screen-head-test-id")
        const sizeTopping = getByTestId("Pizza-order-screen-size-topping-test-id")
        const composition = getByTestId("Pizza-order-screen-ingrediants-composition-test-id")
        const pizzaWrapper = getByTestId("Pizza-order-screen-pizza-wrapper")
        const editSavebtn = getByTestId("Pizza-order-screen-edit-save-btn-test-id")
        const addToBasket = getByTestId("Pizza-order-screen-add-to-basket-test-id")
        const modalFavorite = getByTestId("Pizza-order-screen-modal-saveFavorite-test-id")
        const modalEditAddress = getByTestId("Pizza-order-screen-modal-edit-address-test-id")
        
        expect(container).toBeTruthy
        expect(header).toBeTruthy
        expect(head).toBeTruthy
        expect(sizeTopping).toBeTruthy
        expect(composition).toBeTruthy
        expect(pizzaWrapper).toBeTruthy
        expect(editSavebtn).toBeTruthy
        expect(modalFavorite).toBeTruthy
        expect(modalEditAddress).toBeTruthy
        expect(addToBasket).toBeTruthy

    });

 
});
