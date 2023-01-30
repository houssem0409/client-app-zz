import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import OrderAcceptedCard from "../OrderAcceptedCard";

describe("OrderAcceptedCard test render", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  it("renders same snapShot", async () => {
    const tree = render(<OrderAcceptedCard />);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });
  it("make sure that you render the component OrderAccepted ", async () => {
    const { getByTestId } = render(<OrderAcceptedCard />);
    const track = getByTestId("btn-track-order-test-id");

    const wrapper = getByTestId("OrderAccepted-test-id");
    fireEvent.press(track);
    await waitFor(() =>
      expect(mockNavigation.navigate).toHaveBeenCalledWith("OrderTracking")
    );

    expect(wrapper).toBeTruthy();
  });
});
