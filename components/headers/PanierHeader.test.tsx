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
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = {
      navigate: jest.fn(),
      openDrawer: jest.fn(),
      onNavigateSetState: jest.fn(),
    };
    React.useContext = jest.fn(() => mockNavigation);
  });
    it("renders same snapShot", async () => {
        const tree = render(<PannierHeader  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });

      it("open drawer test", async () => {
        const {getByTestId} = render(<PannierHeader  />);
        const btnDrawerOpen = getByTestId("open-drawer-test-id-p");
        fireEvent.press(btnDrawerOpen);
        await waitFor(() => expect(mockNavigation.openDrawer).toHaveBeenCalled());
      });
      

      it("go To wallet from panier ", async () => {
        const {getByTestId} = render(<PannierHeader  />);
        const navBtn = getByTestId("nav-toWallet-test-id");
        fireEvent.press(navBtn);
        await waitFor(() => expect(mockNavigation.navigate).toHaveBeenCalledWith("RootWallet"));
      });
});
