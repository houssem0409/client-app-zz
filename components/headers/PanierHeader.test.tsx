import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import PannierHeader from "./PannierHeader";
import Toggle from "react-native-toggle-element";


describe("HomeHead", () => {
    it("renders same snapShot", async () => {
        const tree = render(<PannierHeader  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
