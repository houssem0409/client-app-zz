import React, { useState } from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react-native";
import LoginScreen from "../LoginScreen";
import { OrderAcceptedScreen } from "../OrderAcceptedScreen";
import { act } from "react-test-renderer";

afterEach(cleanup);
describe("Order accepted Screen ", () => {
    const mockSetModalHidden = jest.fn()
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = {
      navigate: jest.fn(),
      openDrawer: jest.fn(),
      onNavigateSetState: jest.fn(),
    };
    React.useContext = jest.fn(() => mockNavigation);
    
  });

  it("renders correctly", () => {
    const { getByTestId } = render(<OrderAcceptedScreen />);
    const modal = getByTestId("modal-test-id");

    const container = getByTestId("OrderAccepted-container-test-id");
    const screen = getByTestId("screen-container-test-id");
    expect(container).toBeTruthy();
    expect(screen).toBeTruthy();
    expect(modal).toBeTruthy();
  });
  
  it("renders correctly", async () => {

    const { getByTestId } = render(<OrderAcceptedScreen  />);
    const btnOpenFacture = getByTestId("open-facture-test-id");
    act(() => {
        fireEvent.press(getByTestId("open-facture-test-id"));
      });
      const modal = getByTestId("ModalPicker");
      expect(modal).toBeTruthy();


  
  });
});
