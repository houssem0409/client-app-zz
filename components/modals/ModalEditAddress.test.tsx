import React from "react";
import { render, fireEvent, act } from "@testing-library/react-native";
import ModalEditAddress from "./ModalEditAddress";
import { View } from "react-native";


describe("ModalEditAddress", () => {
  it("renders correctly", () => {
    const { getByTestId } = render(
      <ModalEditAddress setModelHiddenAddress={() => {}} />
    );
    expect(getByTestId("ModalbackgroundTouch-edit-address-test-id")).toBeTruthy();
  });


});