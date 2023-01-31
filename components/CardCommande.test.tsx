import ConfirmCode from "./ConfirmCode";
import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { NavigationContext } from "@react-navigation/native";
import { CodeField } from "react-native-confirmation-code-field";
import CardCommande from "./CardCommande";

describe("PhoneNumberValidationScreen renders Test", () => {
  const mockdata = {
    day: "26",
    month: "Nov",
    order: {
      pizzaSize: "28",
      quantity: "2",
      ingrediants: ["thon", "peppreoni", "scalope"],
    },
    total: "16.200",
  };
  it("renders same snapShot", () => {
    const { getByTestId } = render(<CardCommande order={mockdata} />);
    expect(getByTestId("container")).toBeTruthy();
  });

  it("renders the component correctly", () => {
    const { getByTestId } = render(<CardCommande order={mockdata} />);
    expect(getByTestId("container")).toBeTruthy();
    expect(getByTestId("order-day-test-id")).toBeTruthy();
    expect(getByTestId("order-mounth-test-id")).toBeTruthy();
    expect(getByTestId("order-quantity-test-id")).toBeTruthy();
  });

  it("renders the values correctly ", () => {
    const { getByTestId } = render(<CardCommande order={mockdata} />);
    expect(getByTestId("order-day-test-id").children[0]).toBe(mockdata.day);
    expect(getByTestId("order-mounth-test-id").children[0]).toBe(mockdata.month);
    expect(getByTestId("order-quantity-test-id").children[0]).toBe(mockdata.order.quantity);
  });
});
