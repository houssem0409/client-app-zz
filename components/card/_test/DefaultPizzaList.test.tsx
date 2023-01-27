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
        const tree = render(<DefaultPizzaList  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
