import React from "react";
import { act } from 'react-test-renderer';

import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";

import {ProfileScreen}  from "../ProfileScreen";
afterEach(cleanup);
beforeAll(cleanup);



describe("ProfileForm render", () => {
    let mockNavigation: any;
    beforeEach(() => {
      mockNavigation = {
        navigate: jest.fn(),
        openDrawer: jest.fn(),
        onNavigateSetState: jest.fn(),
        goBack : jest.fn()
      };
      React.useContext = jest.fn(() => mockNavigation);
    });
  it("renders same snapShot", () => {
    const tree = render(<ProfileScreen />);
    expect(tree).toMatchSnapshot();
  });

  it("should render the all fields excactly  ", () => {
    const { getByTestId } = render(<ProfileScreen />);
    const container = getByTestId("profile-screeen-container-test-id");
    const btnGoback = getByTestId("Profile-screen-btn-goBack-test-id");
    const title = getByTestId("Profile-screen-title-test-id");
    const btnEdit = getByTestId("Profile-screen-btn-edit-test-id");
    const name = getByTestId("Profile-screen-name-test-id");
    const lastName = getByTestId("Profile-screen-lastname-test-id");
    const phone = getByTestId("Profile-screen-phone-test-id");
    const email = getByTestId("Profile-screen-email-test-id");
    const input = getByTestId("Profile-screen-input-test-id");
    const editAddress = getByTestId("Profile-screen-edit-address-test-id")

    

    expect(container).toBeTruthy();
    expect(btnGoback).toBeTruthy();
    expect(title).toBeTruthy();
    expect(btnEdit).toBeTruthy();
    expect(name).toBeTruthy();
    expect(lastName).toBeTruthy();
    expect(phone).toBeTruthy();
    expect(email).toBeTruthy();
    expect(editAddress).toBeTruthy();
    expect(input).toBeTruthy();

});

  it("should render the submit button component", () => {
    const { getByTestId } = render(<ProfileScreen navigation={mockNavigation} />);
    const btnEdit = getByTestId("Profile-screen-btn-edit-test-id");
    fireEvent.press(btnEdit)
    expect(mockNavigation.navigate).toBeCalledWith("ProfileEdit");
  });
  it("should render the submit button component", () => {
    const { getByTestId } = render(<ProfileScreen navigation={mockNavigation} />);
    const btnGoback = getByTestId("Profile-screen-btn-goBack-test-id");
    fireEvent.press(btnGoback)
    expect(mockNavigation.goBack).toBeCalled();
  });
});
