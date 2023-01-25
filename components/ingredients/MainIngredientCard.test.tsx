import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import MainIngredientCard from "./MainIngredientCard";
import Toggle from "react-native-toggle-element";


describe("MainIngredientCard", () => {
    it("renders same snapShot", async () => {
        const tree = render(<MainIngredientCard props={Object} />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
