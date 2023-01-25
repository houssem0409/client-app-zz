import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import LegumeCard from "./LegumeCard";
import Toggle from "react-native-toggle-element";


describe("Legume card", () => {
    it("renders same snapShot", async () => {
        const tree = render(<LegumeCard props={Object} />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
