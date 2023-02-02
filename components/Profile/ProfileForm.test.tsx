import React from "react";
import { act } from "react-test-renderer";

import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";

afterEach(cleanup);
beforeAll(cleanup);

import ProfileEditForm from "./ProfileEditForm";
import ProfileForm from "./ProfileForm";

//Mock react-native-keyboard-aware-scroll-view
jest.mock("react-native-keyboard-aware-scroll-view", () => {
  const KeyboardAwareScrollView = require("react-native").ScrollView;
  return { KeyboardAwareScrollView };
});

describe("ProfileForm render", () => {
  it("renders same snapShot", () => {
    const tree = render(<ProfileForm />);
    expect(tree).toMatchSnapshot();
  });

  it("should render the Full Name input ", () => {
    const { getByTestId } = render(<ProfileForm />);
    const input = getByTestId("Profile-form-input-fullname-test-id");
    expect(input).toBeTruthy();
  });

  it("should render the submit button component", () => {
    const { getByTestId } = render(<ProfileForm />);
    const submitButton = getByTestId("Profile-form-submit-button-test-id");
    expect(submitButton).toBeTruthy();
  });
});
describe("ProfileForm", () => {
  it("should display the correct input FullName", async () => {
    const { getByPlaceholder, getByTestId } = render(<ProfileForm />);
    const fullNameInput = getByPlaceholder("Nom et Prénom");

    fireEvent.changeText(fullNameInput, { target: { value: "John Doe" } });
    await waitFor(() => {
      expect(fullNameInput.props.value).toBe("John Doe");
    });
  });

  it("should display the correct input email", async () => {
    const { getByPlaceholder, getByTestId } = render(<ProfileForm />);
    const emailInput = getByTestId("email-test-id");

    fireEvent.changeText(emailInput, {
      target: { value: "johnDoe@gmail.com" },
    });
    await waitFor(() => {
      expect(emailInput.props.value).toBe("johnDoe@gmail.com");
    });
  });
  it("should display the correct input Phone", async () => {
    const { getByPlaceholder, getByTestId } = render(<ProfileForm />);
    const phoneInput = getByTestId("phone-test-id");

    fireEvent.changeText(phoneInput, { target: { value: 58000111 } });
    await waitFor(() => {
      expect(phoneInput.props.value).toBe(58000111);
    });
  });
});
