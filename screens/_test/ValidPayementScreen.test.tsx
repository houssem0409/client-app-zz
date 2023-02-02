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
afterEach(cleanup);
describe("ValidPayementScreen render ", () => {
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
    const { getByTestId } = render(<ValidPayementScreen />);

    const container = getByTestId("ValidPayement-container-test-id");
 

    expect(container).toBeTruthy();

  });
});
