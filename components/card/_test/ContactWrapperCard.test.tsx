import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import ContactWrapperCard from "../ContactWrapperCard";
import Toggle from "react-native-toggle-element";


describe("DefaultPizzaList test render", () => {
    it("renders same snapShot", async () => {
        const tree = render(<ContactWrapperCard  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
