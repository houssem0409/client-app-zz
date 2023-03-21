import React from "react";
import { act } from 'react-test-renderer';

import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";

afterEach(cleanup);
beforeAll(cleanup);

import ProfileEditForm from "./ProfileEditForm";

//Mock react-native-keyboard-aware-scroll-view
jest.mock("react-native-keyboard-aware-scroll-view", () => {
  const KeyboardAwareScrollView = require("react-native").ScrollView;
  return { KeyboardAwareScrollView };
});

describe("LoginScreen render", () => {
  it("renders same snapShot", () => {
    const tree = render(<ProfileEditForm route={undefined} />);
    expect(tree).toMatchSnapshot();
  });

  it("should render the Full Name input ", () => {
    const { getByTestId } = render(<ProfileEditForm route={undefined} />);
    const input = getByTestId("input-fullname-test-id");
    expect(input).toBeTruthy();
  });

  it("should render the submit button component", () => {
    const { getByTestId } = render(<ProfileEditForm route={undefined} />);
    const submitButton = getByTestId("submit-button-test-id");
    expect(submitButton).toBeTruthy();
  });
});
describe('ProfileEditForm', () => {
    it('should display error messages for invalid input FullName', async () => {
      const { getByPlaceholder , getByTestId } = render(<ProfileEditForm route={undefined} />);
      const fullNameInput = getByPlaceholder('Nom et Prénom');
      
      fireEvent(fullNameInput , "onBlur"  )
      await waitFor(() => {

        expect(getByTestId("text-error-name-id")
        ).toBeTruthy()      })
    });
    it('should display error messages for invalid input phone number', async () => {
      const {  getByTestId } = render(<ProfileEditForm route={undefined} />);
      const phoneNumber = getByTestId('phone-test-id');
      
      fireEvent(phoneNumber , "onBlur"  )
      await waitFor(() => {

        expect(getByTestId("text-error-phone-id")
        ).toBeTruthy()      })
    });
    it('should display error messages for invalid input email', async () => {
      const {  getByTestId } = render(<ProfileEditForm route={undefined} />);
      const Email = getByTestId('email-test-id');
      
      fireEvent(Email , "onBlur"  )
      await waitFor(() => {

        expect(getByTestId("text-error-email-id")
        ).toBeTruthy()      })
    });
  });
// describe("LoginScreen Logic ", () => {
//   it("should show an error message if phone number is empty", async () => {
//     const { UNSAFE_getByType, getByTestId } = render(<ProfileEditForm />);
//     const input = UNSAFE_getByType(AppPhoneNumberInput);

//     const submit = getByTestId("submit-button-test-id");
//     fireEvent.press(submit);

//     await waitFor(() =>
//       expect(getByTestId("error-message-test-id")).toBeTruthy()
//     );
//   });

//   it("should show an error message if phone number is invalid", async () => {
//     const { UNSAFE_getByType, getByTestId } = render(<ProfileEditForm />);
//     const input = UNSAFE_getByType(AppPhoneNumberInput);

//     fireEvent.changeText(input, "145441");

//     await waitFor(() =>
//       expect(getByTestId("error-message-test-id")).toBeTruthy()
//     );
//   });

//   it("should NOT show an error message if phone number is valid", async () => {
//     const { UNSAFE_getByType, getByTestId } = render(<ProfileEditForm />);

//     const input = UNSAFE_getByType(AppPhoneNumberInput);

//     let isExist: boolean = true;

//     fireEvent.changeText(input, "52123123");

//     try {
//       getByTestId("error-message-test-id");
//     } catch {
//       isExist = false;
//     }

//     await waitFor(() => expect(isExist).toBeFalsy());
//   });
// });
