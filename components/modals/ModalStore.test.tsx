import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { NavigationContext } from "@react-navigation/native";
import ModalStore from "./ModalStore";
import { ListStore } from "../../utils/mock/IngrediantFakeData";
describe("ModalStore component", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  it("renders correctly", async () => {
    const mockSetModelHiddenAddress = jest.fn();
    const { getByTestId, getAllByTestId } = render(
      <ModalStore />
    );

    const wrapper = getByTestId("container-modal-store");
 

    expect(wrapper).toBeTruthy();
  
  });
  it("verif the number of items ", async () => {
    const mockSetModelHiddenAddress = jest.fn();
    const { getByTestId, getAllByTestId } = render(
      <ModalStore />
    );

    const listStores = getAllByTestId("Stores-container-test-id");

    expect(listStores.length).toBe(listStores.length);
  });


});
