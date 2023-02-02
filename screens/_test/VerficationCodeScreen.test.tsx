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
afterEach(cleanup);
describe("VerficationCodeScreen render ", () => {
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
    const { getByTestId } = render(<VerficationCodeScreen />);

    const container = getByTestId("VerificationCode-container-test-id");
    const header = getByTestId("VerificationCode-header-test-id");
    const body = getByTestId("VerificationCode-body-test-id");
    const footer = getByTestId("VerificationCode-footer-test-id");
 

    expect(container).toBeTruthy();
    expect(header).toBeTruthy();
    expect(body).toBeTruthy();
    expect(footer).toBeTruthy();

  });
});
