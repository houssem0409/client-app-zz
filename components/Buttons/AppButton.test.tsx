import React from "react";

import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";
import AppButton from "./AppButton";

afterEach(cleanup);
beforeAll(cleanup);

describe("AppButton", () => {
    it("renders same snapShot", async () => {
    const {getByTestId} = render(<AppButton title="Test" />);
    await waitFor(() => expect(getByTestId("AppButton-test")).toBeTruthy());
  });
  it("should render the correct title", () => {
    const { getByTestId } = render(<AppButton title="Test" />);

    const text = getByTestId("AppText-wrapper-inside-AppButton");

    expect(text.children[0]).toBe("Test");
  });

  it("should call the onPress function when pressed", () => {
    const onPressMock = jest.fn();
    const { getByTestId } = render(
      <AppButton title="Test" onPress={onPressMock} />
    );
    const button = getByTestId("AppButton-test");
    fireEvent.press(button);
    expect(onPressMock).toHaveBeenCalled();
  });


 
});
