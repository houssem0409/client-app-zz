import React from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react-native";
import LoginScreen from "../LoginScreen";

afterEach(cleanup);
describe("login screen Screen ", () => {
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
    const { getByTestId } = render(<LoginScreen />);
    const loginContainer = getByTestId("loginContainer-test-id");

    const form = getByTestId("loginForm-test-id");
    const termPolicy = getByTestId("terms-policy-test-id");
    expect(loginContainer).toBeTruthy();
    expect(form).toBeTruthy();
    expect(termPolicy).toBeTruthy();
  });
});
