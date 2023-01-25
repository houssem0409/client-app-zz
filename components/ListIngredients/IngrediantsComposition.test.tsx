import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import IngrediantsComposition from "./IngrediantsComposition";
import Toggle from "react-native-toggle-element";


describe("IngrediantsComposition", () => {
    it("renders same snapShot", async () => {
        const tree = render(<IngrediantsComposition  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
