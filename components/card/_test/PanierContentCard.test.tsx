import React from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import PanierContentCard from "../PanierContentCard";
import { Product } from "../../../utils/mock/PizzaClientDataList";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { product1 , product2 } from "../../../utils/mock/IngrediantFakeData";



const mockProductListState = [product1 , product2];

describe("PanierContentCard", () => {
  it("should render correctly", async () => {
    const { getByText , getByTestId , getAllByTestId } = render(
      <PanierContentCard ProductListState={mockProductListState} />
    );

    const items = getAllByTestId("item-test");
    
    await waitFor(() => {
        expect (getByTestId("delivery-test-id")).toBeTruthy();
        expect(getAllByTestId("pizzaComposition")).toBeTruthy();
        expect(items.length).toBe(2); 
    })
  });


});
