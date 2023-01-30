import React from "react";
import { render, fireEvent, act } from "@testing-library/react-native";
import ModalEditAddress from "./ModalEditAddress";
import { View } from "react-native";
import ModalFavorite from "./ModalFavorite";
import ModalPosition from "./ModalPosition";


describe("ModalEditAddress", () => {
  it("renders correctly", () => {
    const { getByText , getByTestId } = render(
      <ModalPosition setModelHiddenAddress={() => {}} />
    );
    expect(getByTestId("position-text-test-id")).toBeTruthy();
    expect(getByTestId("map-wrapper-test-id")).toBeTruthy();
  });

  it("calls setModelHiddenAddress to close modal", () => {
    const setModelHiddenAddress = jest.fn();
    const { getByText } = render(
      <ModalPosition setModelHiddenAddress={setModelHiddenAddress} />
    );
    const closeButton = getByText("Fermer");
    act(() => {
      fireEvent.press(closeButton);
    });
    expect(setModelHiddenAddress).toHaveBeenCalledWith(false);
  });
});