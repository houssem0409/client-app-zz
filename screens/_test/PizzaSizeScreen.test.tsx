
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { PizzaDefaultScreen } from "../PizzaDefaultScreen";
import { PizzaOrderScreen } from "../PizzaOrderScreen";
import { PizzaSizeScreen } from "../PizzaSizeScreen";


describe("PizzaSizeScreen Screen", () => {
    it("renders same snapShot", async () => {
        const {getByTestId } = render(<PizzaSizeScreen  />);
        
        const container = getByTestId("Pizza-size-container-test-id")
        const header = getByTestId("Pizza-size-header-test-id")
        const head = getByTestId("Pizza-size-head-test-id")
        const body = getByTestId("Pizza-size-body-test-id")
        const modalFavorite = getByTestId("Pizza-size-modalFavorite-test-id")
        const modalEditAddress = getByTestId("Pizza-size-edit-address-test-id")
        
        expect(container).toBeTruthy
        expect(header).toBeTruthy
        expect(head).toBeTruthy
        expect(body).toBeTruthy
        expect(modalFavorite).toBeTruthy
        expect(modalEditAddress).toBeTruthy

    });

 
});
