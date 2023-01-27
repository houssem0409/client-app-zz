
import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import OrderStatusWrapperCard from "../OrderStatusWrapperCard";


it("should render the OrderStatusWrapperCard", () => {
    const { getByText, getByTestId } = render(<OrderStatusWrapperCard />);
    expect(getByTestId("orderTrackingTitle")).toBeTruthy();
    expect(getByTestId("status1")).toBeTruthy();
    expect(getByTestId("status2")).toBeTruthy();
    expect(getByTestId("status3")).toBeTruthy();
    expect(getByTestId("status4")).toBeTruthy();
    expect(getByTestId("status5")).toBeTruthy();
  });