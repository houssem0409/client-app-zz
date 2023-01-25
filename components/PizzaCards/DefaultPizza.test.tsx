import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import DefaultPizza from "./DefaultPizza";
import Toggle from "react-native-toggle-element";


describe("DefaultPizza", () => {
    it("renders same snapShot", async () => {
        const tree = render(<DefaultPizza  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
