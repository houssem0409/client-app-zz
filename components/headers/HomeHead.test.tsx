import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import HomeHead from "./HomeHead";
import Toggle from "react-native-toggle-element";


describe("HomeHead", () => {
    it("renders same snapShot", async () => {
        const tree = render(<HomeHead  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
