import React from "react";

import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";

import AppPhoneNumberInput from "./AppPhoneNumberInput";

import PhoneInput from "react-native-phone-number-input";

jest.mock("react-native/Libraries/Animated/NativeAnimatedHelper");

describe("AppPhoneNumberInput ==========> ", () => {
  afterEach(cleanup);
  beforeAll(cleanup);
  it("---- Render Correctly", async () => {
    const { UNSAFE_getByType } = render(
      <AppPhoneNumberInput onChangeText={() => {}} value={""} defaultValue="" />
    );
    const input = UNSAFE_getByType(PhoneInput);
    await waitFor(() => expect(input).toBeTruthy());
  });

  it("---- Should render with the correct placeholder text", () => {
    const placeholder = "Enter Phone Number";
    const { getByPlaceholder } = render(
      <AppPhoneNumberInput
        placeholder={placeholder}
        onChangeText={() => {}}
        value={""}
        defaultValue=""
      />
    );
    const input = getByPlaceholder(placeholder);
    expect(input).toBeTruthy();
  });

  it("---- Should call onChangeText when the text input changes", () => {
    const onChangeTextMock = jest.fn();
    const { UNSAFE_getByType } = render(
      <AppPhoneNumberInput
        onChangeText={onChangeTextMock}
        value={""}
        defaultValue=""
      />
    );
    const input = UNSAFE_getByType(PhoneInput);
    fireEvent.changeText(input, "1234567890");
    expect(onChangeTextMock).toHaveBeenCalledWith("1234567890");
  });
});
