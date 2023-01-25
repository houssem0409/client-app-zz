import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import CheeseCard from "./CheeseCard";
import Toggle from "react-native-toggle-element";


describe("Cheese card", () => {
    it("renders same snapShot", async () => {
        const tree = render(<CheeseCard props={Object} />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
