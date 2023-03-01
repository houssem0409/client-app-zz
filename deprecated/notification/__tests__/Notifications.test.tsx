import "react-native";
import React from "react";
import { cleanup, render, waitFor } from "react-native-testing-library";
import Notifications from "../Notifications";
import "@testing-library/jest-dom/extend-expect";

afterEach(cleanup);
beforeAll(cleanup);

describe("Notifications component", () => {
  it("should render with success props", async () => {
    const { getByTestId } = render(
      <Notifications
        success
        message="Transaction successful"
        plus
        fees={10}
        visible
      />
    );
    await waitFor(() => {
      expect(getByTestId("notification-operator-text").children).toStrictEqual([
        "+",
        " ",
        "10",
      ]);
      expect(getByTestId("notification-message-text").children[0]).toBe(
        "Transaction successful"
      );
    });
  });

  it("should render with failure props", async () => {
    const { getByTestId } = render(
      <Notifications
        failure
        message="Transaction failed"
        minus
        fees={5}
        visible
      />
    );
    await waitFor(() => {
      expect(getByTestId("notification-operator-text").children).toStrictEqual([
        "-",
        " ",
        "5",
      ]);
      expect(getByTestId("notification-message-text").children[0]).toBe(
        "Transaction failed"
      );
    });
  });

  it("should call onPress function when close icon is pressed", async () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <Notifications
        message="Transaction successful"
        plus
        fees={10}
        visible
        onPress={onPress}
      />
    );
    const closeIcon = getByTestId("notification-close-icon");
    closeIcon.props.onPress();

    expect(onPress).toHaveBeenCalled();
  });
});
