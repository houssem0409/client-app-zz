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
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  const mockSetModalHidden = jest.fn()
    it("renders same snapShot", async () => {
        const tree = render(<HomeHead setModelHiddenAddress={function (args: boolean): void {
          throw new Error("Function not implemented.");
        } } setModalSwitch={function (args: boolean): void {
          throw new Error("Function not implemented.");
        } }  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });

      it("Show modal Address ", async () => {
        const {getByTestId} = render(<HomeHead setModelHiddenAddress={mockSetModalHidden} setModalSwitch={function (args: boolean): void {
          throw new Error("Function not implemented.");
        } } />);
        
        const wrapper = getByTestId("edit-btn-test-id")
        fireEvent.press(wrapper)
        await waitFor(() =>
        expect(mockSetModalHidden).toHaveBeenCalledWith(true)
      );
      });

});
