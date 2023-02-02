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
import { ValidPayementScreen } from "../ValidPayementScreen";
import { VerficationCodeScreen } from "../VerficationCodeScreen";
import { WalletScreen } from "../WalletScreen";
afterEach(cleanup);
describe("WalletScreen render ", () => {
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
    const { getByTestId } = render(
      <WalletScreen navigation={mockNavigation} />
    );

    const container = getByTestId("Wallet-screen-container-test-id");
    const header = getByTestId("Wallet-screen-Solde-wrapper-test-id");
    const btnRecharge = getByTestId("wallet-screen-btn-recharge-test-id");
    const btnTransfer = getByTestId("wallet-screen-btn-transfer-test-id");

    expect(container).toBeTruthy();
    expect(header).toBeTruthy();
    expect(btnRecharge).toBeTruthy();
    expect(btnTransfer).toBeTruthy();
  });
  it("make sure that navigate to recharge screen when recharge button is pressed ", () => {
    const { getByTestId } = render(
      <WalletScreen navigation={mockNavigation} />
    );

    const btnRecharge = getByTestId("wallet-screen-btn-recharge-test-id");

    fireEvent.press(btnRecharge);
    expect(mockNavigation.navigate).toBeCalledWith("Recharge");
  });
  it("make sure that navigate to transfer screen when recharge button is pressed ", () => {
    const { getByTestId } = render(
      <WalletScreen navigation={mockNavigation} />
    );

    const btnTransfer = getByTestId("wallet-screen-btn-transfer-test-id");

    fireEvent.press(btnTransfer);
    expect(mockNavigation.navigate).toBeCalledWith("Transfer");
  });
});
