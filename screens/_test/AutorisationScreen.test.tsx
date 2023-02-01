import React from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react-native";
import AutorisationScreen from "../AutorisationScreen";

afterEach(cleanup);
describe("Autorisation Screen ", () => {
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
    const { getByTestId, queryByTestId } = render(<AutorisationScreen />);
    const body = getByTestId("body-test-id");

    const container = getByTestId("container-test-id");
    expect(container).toBeTruthy();
    expect(body).toBeTruthy();
  });
  it("make sure the Autorisation button navigate to the Register Screen", async () => {
    const { getByTestId, queryByTestId } = render(<AutorisationScreen />);
    const btnAutorisation = getByTestId("autorisation-btn-test-id");

    fireEvent.press(btnAutorisation);
    await waitFor(() => {
      expect(mockNavigation.navigate).toBeCalledWith("Register");
    });
  });
});
