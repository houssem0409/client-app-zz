

import React from "react";
import { cleanup, fireEvent, render, waitFor } from "react-native-testing-library";
import { bool } from "yup";
import { boolean } from "yup/lib/locale";
import Footer from "./Footer";

afterEach(cleanup);
beforeAll(cleanup);

describe("Footer", () => {
    let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  it("renders same snapShot", async () => {
    const tree = render(<Footer />);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });


  it("navigates to the commandes when the commandes tab is pressed", async () => {
    const { getByTestId } = render(<Footer />);
    fireEvent.press(getByTestId("commandeBtn-test-id"));
    await waitFor(() =>
      expect(mockNavigation.navigate).toHaveBeenCalledWith("tabnav"),
      
      
    );
  });
  

});
