import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { PizzaDefaultScreen } from "../PizzaDefaultScreen";


describe("DefaultPizza Screen", () => {
    it("renders same snapShot", async () => {
        const {getByTestId } = render(<PizzaDefaultScreen  />);
        
        const container = getByTestId("Pizza-default-screen-container-test-id")
        const header = getByTestId("Pizza-default-header-test-id")
        const head = getByTestId("Pizza-default-head-test-id")
        const list = getByTestId("Pizza-default-list-test-id")
        const modal = getByTestId("Pizza-default-modal-test-id")
        const modalEditAddress = getByTestId("Pizza-default-modal-edit-address-test-id")
        const btnNextWrapper = getByTestId("Pizza-default-btn-start-test-id")
        
        expect(container).toBeTruthy
        expect(header).toBeTruthy
        expect(head).toBeTruthy
        expect(list).toBeTruthy
        expect(modal).toBeTruthy
        expect(modalEditAddress).toBeTruthy
        expect(btnNextWrapper).toBeTruthy

    });

 
});
