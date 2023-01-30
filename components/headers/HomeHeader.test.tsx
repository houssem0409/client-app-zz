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
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), openDrawer: jest.fn(),  onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
    it("renders same snapShot", async () => {
        const tree = render(<HomeHeader  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
      it("open drawer test", async () => {
        const {getByTestId} = render(<HomeHeader  />);
        const btnDrawerOpen = getByTestId("open-drawer-test-id")
        fireEvent.press(btnDrawerOpen)
        await waitFor(() => expect(mockNavigation.openDrawer).toHaveBeenCalled());
      });
      it("go to wallet test", async () => {
        const {getByTestId} = render(<HomeHeader  />);
        const navToWallet = getByTestId("btn-wallet-test-id")
        fireEvent.press(navToWallet)
        await waitFor(() =>
        expect(mockNavigation.navigate).toHaveBeenCalledWith("RootWallet"),
        
        
      );
      });

});
