import React from "react";
import { ScrollView, View, StyleSheet } from "react-native";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Facture from "./Facture";
import { invoice } from "../utils/mock/IngrediantFakeData";
import { totalPrice } from "../utils";

describe("PanierContentCard", () => {
  it("should render correctly", async () => {
    const { getByText, getByTestId, getAllByTestId } = render(<Facture />);

    const items = getByTestId("container-products-test-id");
    const closebtn = getByTestId("close-btn-test-id");
    const factureHead = getByTestId("facture-head-test-id");
    await waitFor(() => {
      expect(items).toBeTruthy();
      expect(closebtn).toBeTruthy();
      expect(factureHead).toBeTruthy();

    });
  });
  it("should render the exact number of items", async () => {
    const { getByText, getByTestId, getAllByTestId } = render(<Facture />);
     
    const total = getByTestId("total-test-id")
    const items = getAllByTestId("container-product-test-id");
    await waitFor(() => {
      expect(items.length).toBe(invoice.panier.product.length);
    });
  });
  it("should render the exact total", async () => {
    const { getByText, getByTestId, getAllByTestId } = render(<Facture />);
     
    const total = getByTestId("total-test-id")
    await waitFor(() => {
      expect(total.props.children[0]).toBe(totalPrice(invoice.panier.product));
    });
  });
});
