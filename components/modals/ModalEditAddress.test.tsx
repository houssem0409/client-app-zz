import React from "react";
import { render, fireEvent, act } from "@testing-library/react-native";
import ModalEditAddress from "./ModalEditAddress";
import { View } from "react-native";


describe("ModalEditAddress", () => {
  it("renders correctly", () => {
    const { getByText } = render(
      <ModalEditAddress setModelHiddenAddress={() => {}} />
    );
    expect(getByText("Address")).toBeTruthy();
    expect(getByText("Save")).toBeTruthy();
  });

  it("sets text value", () => {
    const { getByPlaceholderText } = render(
      <ModalEditAddress setModelHiddenAddress={() => {}} />
    );
    const textInput = getByPlaceholderText("Useless Multiline Placeholder");
    act(() => {
      fireEvent.changeText(textInput, "new value");
    });
    expect(textInput.props.value).toEqual("new value");
  });

  it("calls setModelHiddenAddress to close modal", () => {
    const setModelHiddenAddress = jest.fn();
    const { getByText } = render(
      <ModalEditAddress setModelHiddenAddress={setModelHiddenAddress} />
    );
    const closeButton = getByText("Fermer");
    act(() => {
      fireEvent.press(closeButton);
    });
    expect(setModelHiddenAddress).toHaveBeenCalledWith(false);
  });
});