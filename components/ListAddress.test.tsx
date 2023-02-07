import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Toggle from "react-native-toggle-element";
import AddAddress from "./AddAddress";
import ListAddress from "./ListAddress";
import { data } from "./modals/ModalEditAddress";

describe("List Address component", () => {
  const mockSetIsAddAddress = jest.fn();
  const mockData = data;
  it("renders content", async () => {
    const { getByTestId } = render(
      <ListAddress setIsAddAddress={mockSetIsAddAddress} data={mockData} />
    );
    const container = getByTestId("container-list-address-test-id");

    await waitFor(() => expect(container).toBeTruthy());
  });
  it("renders content", async () => {
    const { getByTestId } = render(
      <ListAddress setIsAddAddress={mockSetIsAddAddress} data={mockData} />
    );
    const btn = getByTestId("btn-list-address-test-id");
    fireEvent.press(btn);
    await waitFor(() => expect(mockSetIsAddAddress).toBeCalledWith(true));
  });
  it("make sure that the component render the selected and the unselected address ", async () => {
    const { getByTestId } = render(
      <ListAddress setIsAddAddress={mockSetIsAddAddress} data={mockData} />
    );
    const dataCount = getByTestId("data-count-test-id");
    await waitFor(() => expect(dataCount.children.length).toBe(2));
  });
});
