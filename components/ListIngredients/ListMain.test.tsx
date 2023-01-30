import { enableFetchMocks } from 'jest-fetch-mock'
enableFetchMocks()
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Toggle from "react-native-toggle-element";
import ListMain from './ListMain';

describe("List Main", () => {
    beforeEach(() => {
       const getIgrediantList = jest.fn()
      });
  it("renders same snapShot", async () => {
    const tree = render(<ListMain />);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });
  it("test the pizza compositiion ", async () => {
    const mockIngrediantList = [
      { name: "Poulpe", type: "Viande" },
      { name: "Thon", type: "Viande" },
    ];
    const { getByText, getByTestId } = render(
      <ListMain ingrediantList={mockIngrediantList} />
    );
  
    expect(getByText("Poulpe")).toBeTruthy();
    expect(getByText("Thon")).toBeTruthy();
  });
  it("verif number of elements in the list " , async () => {
    const mockSetClickedCheese = jest.fn()
    const mockIngrediantList = [
      { name: "Poulpe", type: "Viande" },
      { name: "Thon", type: "Viande" },
    ];

    const { getByText, getByTestId , getAllByTestId  } = render(
      <ListMain ingrediantList={mockIngrediantList}  />
    
    );
    const elements = getAllByTestId('item-test')
    await waitFor(() => {
      expect(elements.length).toBe(2);
    });
  })
});
