import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import ContactWrapperCard from "../ContactWrapperCard";
import Toggle from "react-native-toggle-element";


describe("Contat wrapper test render", () => {
    it("renders same snapShot", async () => {
        const {getByTestId} = render(<ContactWrapperCard  />);
        await waitFor(() => expect(getByTestId("Conatct-wrapper-container-test-id")).toBeTruthy());
      });
});
