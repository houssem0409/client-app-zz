import React from "react";
import { render, fireEvent, act } from "@testing-library/react-native";
import ModalEditAddress from "./ModalEditAddress";
import { View } from "react-native";
import ModalFavorite from "./ModalFavorite";


describe("ModalEditAddress", () => {
  it("renders correctly", () => {
    const { getByText , getByTestId } = render(
      <ModalFavorite setModelHiddenAddress={() => {}} />
    );
    expect(getByTestId("pizza-fav-title-test-id")).toBeTruthy();
    expect(getByTestId("pizza-description-test-id")).toBeTruthy();
  });

  it("calls setModelHiddenAddress to close modal", () => {
    const setModelHiddenAddress = jest.fn();
    const { getByText } = render(
      <ModalFavorite setModelHiddenAddress={setModelHiddenAddress} />
    );
    const closeButton = getByText("Fermer");
    act(() => {
      fireEvent.press(closeButton);
    });
    expect(setModelHiddenAddress).toHaveBeenCalledWith(false);
  });
});