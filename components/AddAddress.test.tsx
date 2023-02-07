

import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Toggle from "react-native-toggle-element";
import AddAddress from "./AddAddress";


describe("Add address component", () => {
    const mockSetIsAddAddress = jest.fn()
    it("renders content", async () => {
        const {getByTestId} = render(<AddAddress setIsAddAddress={mockSetIsAddAddress} />);
        const container = getByTestId("container-add-address-test-id")
        
        await waitFor(() => expect(container).toBeTruthy());
      });
      it("renders content", async () => {
        const {getByTestId} = render(<AddAddress setIsAddAddress={mockSetIsAddAddress} />);
        const btn = getByTestId("btn-save-add-address-test-id")
        fireEvent.press(btn)
        await waitFor(() => expect(mockSetIsAddAddress).toBeCalledWith(false));
      });
});
