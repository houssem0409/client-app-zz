import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import DefaultPizzaList from "../DefaultPizzaList";
import Toggle from "react-native-toggle-element";


describe("DefaultPizzaList test render", () => {
    it("renders same snapShot", async () => {
        const {getByTestId} = render(<DefaultPizzaList  />);
        await waitFor(() => expect(getByTestId('DefaultPizzaList-container-test-id')).toBeTruthy());
      });
});
