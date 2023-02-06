


import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { PizzaStoreScreen } from "../PizzaStoreScreen";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import {
  ScrollView,
  FlatList
} from 'react-native-gesture-handler';


describe("PizzaStoreScreen Screen", () => {
    it("renders same snapShot", async () => {
        const {getByTestId } = render(<PizzaStoreScreen  />);
        
        const container = getByTestId("Pizza-store-container-test-id")
        const header = getByTestId("Pizza-store-modal-edit-address-test-id")
        const btn = getByTestId("circle-btn-test-id")
        const modalFavorite = getByTestId("Pizza-store-header-test-id")
        const modalEditAddress = getByTestId("Pizza-store-head-test-id")

        
        
        expect(container).toBeTruthy
        expect(header).toBeTruthy
        expect(btn).toBeTruthy
        expect(modalFavorite).toBeTruthy
        expect(modalEditAddress).toBeTruthy

    });

 
});
