import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import OrderAcceptedCard from "../OrderAcceptedCard";
import QuantityCard from "../QuantityCard";

describe("OrderAcceptedCard test render", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  const mockSetMyQuantity = jest.fn()
  const mockMyQuantity = 1
  const mockSellingType = "delivery"
  it("Quantity card renders correctly", async () => {
    const {getByTestId} = render(<QuantityCard  setMyQuantity={mockSetMyQuantity} myQuantity={mockMyQuantity} sellingType={mockSellingType} />);
    const container = getByTestId("Quantity-card-container-test-id")

    await waitFor(() => expect(container).toBeTruthy());
  });
  it("make sure that the quantity has been reduced by 1 ", async () => {
    const { getByTestId } = render(<QuantityCard setMyQuantity={mockSetMyQuantity} myQuantity={mockMyQuantity} sellingType={mockSellingType} />);
    const minusBtn = getByTestId("Quantity-card-minus-btn-test-id");

  
    fireEvent.press(minusBtn);
    await waitFor(() =>
      expect(mockSetMyQuantity).toHaveBeenCalledWith(0)
    );

  });
  it("make sure that the quantity has been increased by 1 ", async () => {
    const { getByTestId } = render(<QuantityCard setMyQuantity={mockSetMyQuantity} myQuantity={mockMyQuantity} sellingType={mockSellingType} />);
    const maximusBtn = getByTestId("Quantity-card-maximus-btn-test-id");

  
    fireEvent.press(maximusBtn);
    await waitFor(() =>
      expect(mockSetMyQuantity).toHaveBeenCalledWith(2)
    );

  });
});
