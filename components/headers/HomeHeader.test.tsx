import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import HomeHeader from "./HomeHeader";
import Toggle from "react-native-toggle-element";


describe("HomeHead", () => {
    it("renders same snapShot", async () => {
        const tree = render(<HomeHeader  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
