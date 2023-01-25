import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import PizzaComposition from "./PizzaComposition";
import Toggle from "react-native-toggle-element";


describe("PizzaComposition", () => {
    it("renders same snapShot", async () => {
        const tree = render(<PizzaComposition  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
