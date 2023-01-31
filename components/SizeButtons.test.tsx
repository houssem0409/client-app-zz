import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import SizeButtons from "./SizeButtons";


describe("Size buttons Component ", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
   const mockHandelPizzaSize = jest.fn()
  const mockSetModalHidden = jest.fn()
    it("renders the container of the component", async () => {
        const pizzaPriceSize = { size: 20, price: 4 }
        const {getByTestId} = render(<SizeButtons handlePizzaSize={mockHandelPizzaSize} pizzaPriceSize={pizzaPriceSize} />);
        const container = getByTestId("container-test-id")
        await waitFor(() => expect(container).toBeTruthy());
      });

      it("make sure that the 20 cm button is pressed  ", async () => {
        const pizzaPriceSize = { size: 20, price: 4 }

        const {getByTestId} = render(<SizeButtons handlePizzaSize={mockHandelPizzaSize} pizzaPriceSize={pizzaPriceSize} />);
        
        const btn20 = getByTestId("btn-pizza-size-20-test-id")
        fireEvent.press(btn20)
        await waitFor(() =>
        expect(mockHandelPizzaSize).toHaveBeenCalledWith({ size: 20, price: 4 })
        
      );
    });
      
      it("make sure that the 30 cm button is pressed  ", async () => {
        const pizzaPriceSize = { size: 30, price: 6 }

        const {getByTestId} = render(<SizeButtons handlePizzaSize={mockHandelPizzaSize} pizzaPriceSize={pizzaPriceSize} />);
        
        const btn30 = getByTestId("btn-pizza-size-30-test-id")
        fireEvent.press(btn30)
        await waitFor(() =>
        expect(mockHandelPizzaSize).toHaveBeenCalledWith({ size: 30, price: 6 })
      );
    });
      it("make sure that the 40 cm button is pressed  ", async () => {
        const pizzaPriceSize = { size: 42, price: 8 }

        const {getByTestId} = render(<SizeButtons handlePizzaSize={mockHandelPizzaSize} pizzaPriceSize={pizzaPriceSize} />);
        
        const btn40 = getByTestId("btn-pizza-size-40-test-id")
        fireEvent.press(btn40)
        await waitFor(() =>
        expect(mockHandelPizzaSize).toHaveBeenCalledWith({ size: 42, price: 8 })
      );
      });

});
