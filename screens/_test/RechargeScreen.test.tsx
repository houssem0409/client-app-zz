import React from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";
import AutorisationScreen from "../AutorisationScreen";
import { CommandesScreen } from "../CommandesScreen";
import { data } from "../CommandesScreen";
import { RechargeScreen } from "../RechargeScreen";
afterEach(cleanup);
describe("Recharge-screen Screen ", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = {
      navigate: jest.fn(),
      openDrawer: jest.fn(),
      onNavigateSetState: jest.fn(),
      goBack : jest.fn()
    };
    React.useContext = jest.fn(() => mockNavigation);
  });
  it("renders correctly", () => {
    const { getByTestId } = render(<RechargeScreen />);

    const container = getByTestId("Recharge-screen-container-test-id");
    const btn = getByTestId("Recharge-screen-goBack-btn-test-id");
    const title = getByTestId("Recharge-screen-title-test-id");
    const SoldeWrapper = getByTestId("Recharge-screen-solde-wrapper-test-id");

    expect(container).toBeTruthy();
    expect(btn).toBeTruthy();
    expect(title).toBeTruthy();
    expect(SoldeWrapper).toBeTruthy();
  });

  it("renders correctly", async () => {
    const { getByTestId } = render(<RechargeScreen navigation={mockNavigation} />);

    const btn = getByTestId("Recharge-screen-goBack-btn-test-id");

    fireEvent.press(btn);
    await waitFor(() => {
      expect(mockNavigation.navigate).toBeCalledWith("WalletHome");
    });
  });
});
