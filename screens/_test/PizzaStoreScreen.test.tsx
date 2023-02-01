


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
import { PizzaStoreScreen } from "../PizzaStoreScreen";


describe("PizzaStoreScreen Screen", () => {
    it("renders same snapShot", async () => {
        const {getByTestId } = render(<PizzaStoreScreen  />);
        
        const container = getByTestId("Pizza-store-container-test-id")
        const header = getByTestId("Pizza-store-modal-edit-address-test-id")
        const head = getByTestId("modal-store-test-id")
        const btn = getByTestId("circle-btn-test-id")
        const modalFavorite = getByTestId("Pizza-store-header-test-id")
        const modalEditAddress = getByTestId("Pizza-store-head-test-id")
        const mapView = getByTestId("Pizza-store-mapView-test-id")

        
        
        expect(container).toBeTruthy
        expect(header).toBeTruthy
        expect(head).toBeTruthy
        expect(btn).toBeTruthy
        expect(modalFavorite).toBeTruthy
        expect(modalEditAddress).toBeTruthy
        expect(mapView).toBeTruthy

    });

 
});
