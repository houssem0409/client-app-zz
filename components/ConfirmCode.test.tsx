import ConfirmCode from "./ConfirmCode";
import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { NavigationContext } from "@react-navigation/native";
import { CodeField } from "react-native-confirmation-code-field";

describe("PhoneNumberValidationScreen renders Test", () => {
  it("renders same snapShot", () => {
    const {getByTestId} = render(<ConfirmCode />);
    expect(getByTestId("ConfirmCode-test-id")).toBeTruthy();
  });

  it("renders the component", () => {
    const { getByTestId } = render(<ConfirmCode />);
    expect(getByTestId("ConfirmCode-test-id")).toBeTruthy();
  });

  it("should render the Code Field input component", () => {
    const { UNSAFE_getByType } = render(<ConfirmCode />);
    const input = UNSAFE_getByType(CodeField);
    expect(input).toBeTruthy();
  });
});
