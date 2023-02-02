import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import Toggle from "react-native-toggle-element";
import LoginForm from "./LoginForm";


describe("login", () => {
    it("renders same snapShot", async () => {
        const tree = render(<LoginForm  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
});
