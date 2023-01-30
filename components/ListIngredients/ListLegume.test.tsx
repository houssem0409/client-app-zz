import { enableFetchMocks } from 'jest-fetch-mock'
enableFetchMocks()
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import ListLegume from "./ListLegume";
import Toggle from "react-native-toggle-element";

describe("ListLegume", () => {
    beforeEach(() => {
       const getIgrediantList = jest.fn()
      });
  it("renders same snapShot", async () => {
    const tree = render(<ListLegume />);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });
  it("test the pizza compositiion ", async () => {
    const mockIngrediantList = [
      { name: "Basilic", type: "Légume" },
      { name: "Carotte", type: "Légume" },
    ];
    const { getByText, getByTestId } = render(
      <ListLegume ingrediantList={mockIngrediantList} />
    );
  
    expect(getByText("Basilic")).toBeTruthy();
    expect(getByText("Carotte")).toBeTruthy();
  });
  it("verif number of elements in the list " , async () => {
    const mockSetClickedCheese = jest.fn()
    const mockIngrediantList = [
      { name: "Basilic", type: "Légume" },
      { name: "Carotte", type: "Légume" },
    ];

    const { getByText, getByTestId , getAllByTestId  } = render(
      <ListLegume ingrediantList={mockIngrediantList}  />
    
    );
    const elements = getAllByTestId('item-test')
    await waitFor(() => {
      expect(elements.length).toBe(2);
    });
  })
});


