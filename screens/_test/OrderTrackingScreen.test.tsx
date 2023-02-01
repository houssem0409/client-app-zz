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
import { OrderTrackingScreen } from "../OrderTrackingScreen";

afterEach(cleanup);
describe("Order accepted Screen ", () => {
  const mockSetModalHidden = jest.fn();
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
    const { getByTestId } = render(<OrderTrackingScreen />);

    const container = getByTestId("order-tracking-container-test-id");
    const header = getByTestId("header-test-id");
    const status = getByTestId("order-status-test-id");
    const contactWrapper = getByTestId("contact-wrapped-card-test-id");
    const btnCancel = getByTestId("btn-cancel-wrapper-test-id");

    
    expect(container).toBeTruthy();
    expect(header).toBeTruthy();
    expect(status).toBeTruthy();
    expect(contactWrapper).toBeTruthy();
    expect(btnCancel).toBeTruthy();
  });

 
});
