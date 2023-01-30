import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { NavigationContext } from "@react-navigation/native";
import ModalStore from "./ModalStore";

describe("ModalStore component", () => {
    let mockNavigation: any;
    beforeEach(() => {
      mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
      React.useContext = jest.fn(() => mockNavigation);
    });
    it("renders correctly", async () => {
        const mockSetModelHiddenAddress = jest.fn()
       const {getByTestId , getAllByTestId} = render(<ModalStore setModelHiddenAddress={mockSetModelHiddenAddress}/>)
    
       const wrapper = getByTestId('btn-close-container-test-id')
       const closebtn = getByTestId('btn-close-test-id')
       const listStores = getAllByTestId('Stores-container-test-id')
    
       expect(wrapper).toBeTruthy()
       expect(closebtn).toBeTruthy()
       expect(listStores.length).toBeTruthy()
     
    
      });
  it("verif the number of items ", async () => {
    const mockSetModelHiddenAddress = jest.fn()
   const {getByTestId , getAllByTestId} = render(<ModalStore setModelHiddenAddress={mockSetModelHiddenAddress}/>)

   const listStores = getAllByTestId('Stores-container-test-id')

   expect(listStores.length).toBe(2)
  

  });


  it("verif the close Modal is called ", async () => {
    const mockSetModelHiddenAddress = jest.fn()
   const {getByTestId , getAllByTestId} = render(<ModalStore setModelHiddenAddress={mockSetModelHiddenAddress}/>)

   const closebtn = getByTestId('btn-close-test-id')

 
   fireEvent.press(closebtn)
   await waitFor(() => {
     expect(mockSetModelHiddenAddress).toBeCalled()
   })

  });

});