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
import { PanierScreen } from "../PanierScreen";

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
    const { getByTestId } = render(<PanierScreen />);

    const container = getByTestId("PanierScreen-container-test-id");
    const PanierHeader = getByTestId("panier-header-test-id");
    const head = getByTestId("head-test-id");
    const btnNext = getByTestId("btn-next-test-id");
    const modal = getByTestId("modal-test-id");
     const panierCard = getByTestId("panier-card-test-id")
     const title = getByTestId("title-test-id")
    
    expect(container).toBeTruthy();
    expect(PanierHeader).toBeTruthy();
    expect(head).toBeTruthy();
    expect(btnNext).toBeTruthy();
    expect(modal).toBeTruthy();
    expect(panierCard).toBeTruthy();
    expect(title).toBeTruthy();
  });

 
});
