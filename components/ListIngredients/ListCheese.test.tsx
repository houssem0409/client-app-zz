import { enableFetchMocks } from 'jest-fetch-mock'
enableFetchMocks()
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import ListCheese from "./ListCheese";
import Toggle from "react-native-toggle-element";

describe("ListCheese", () => {
    beforeEach(() => {
       const getIgrediantList = jest.fn()
      });
  it("renders same snapShot", async () => {
    const tree = render(<ListCheese />);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });
  it("test the pizza compositiion ", async () => {
    const mockIngrediantList = [
      { name: "Mozzarella", type: "Cheese" },
      { name: "Cheddar", type: "Cheese" },
    ];
    const { getByText, getByTestId } = render(
      <ListCheese ingrediantList={mockIngrediantList} />
    );
  
    expect(getByText("Mozzarella")).toBeTruthy();
    expect(getByText("Cheddar")).toBeTruthy();
  });
  it("verif number of elements in the list " , async () => {
    const mockSetClickedCheese = jest.fn()
    const mockIngrediantList = [
      { name: "Mozzarella", type: "Cheese" },
      { name: "Cheddar", type: "Cheese" },
    ];

    const { getByText, getByTestId , getAllByTestId  } = render(
      <ListCheese ingrediantList={mockIngrediantList}  />
    
    );
    const elements = getAllByTestId('item-test')
    await waitFor(() => {
      expect(elements.length).toBe(2);
    });
  })
});
