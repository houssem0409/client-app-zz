import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Toggle from "react-native-toggle-element";
import SelectedIngrediantButtons from "./SelectedIngrediantButtons";


describe("HomeHead", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
   const mockSetIngrediantType = jest.fn()
  const mockSetModalHidden = jest.fn()
    it("renders the container of the component", async () => {
        const {getByTestId} = render(<SelectedIngrediantButtons setIngrediantType={mockSetIngrediantType} sellingType={""} ingrediantType={""}  />);
        const container = getByTestId("container-test-id")
        await waitFor(() => expect(container).toBeTruthy());
      });

      it("make sure that the Legume button is pressed  ", async () => {
        const {getByTestId} = render(<SelectedIngrediantButtons setIngrediantType={mockSetIngrediantType} sellingType={""} ingrediantType={""} />);
        
        const btnlegume = getByTestId("setLegume-btn-test-id")
        fireEvent.press(btnlegume)
        await waitFor(() =>
        expect(mockSetIngrediantType).toHaveBeenCalledWith("légumes")
        
      );
    });
      
      it("make sure that the viande button is pressed  ", async () => {
        const {getByTestId} = render(<SelectedIngrediantButtons setIngrediantType={mockSetIngrediantType} />);
        
        const btnviande = getByTestId("setViande-btn-test-id")
        fireEvent.press(btnviande)
        await waitFor(() =>
        expect(mockSetIngrediantType).toHaveBeenCalledWith("viande")
      );
    });
      it("make sure that the Cheese button is pressed  ", async () => {
        const {getByTestId} = render(<SelectedIngrediantButtons setIngrediantType={mockSetIngrediantType} />);
        
        const btnCheese = getByTestId("setCheese-btn-test-id")
        fireEvent.press(btnCheese)
        await waitFor(() =>
        expect(mockSetIngrediantType).toHaveBeenCalledWith("fromage")
      );
      });

});
