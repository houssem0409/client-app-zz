import React from "react";
import { render, fireEvent, cleanup } from "@testing-library/react-native";
import LegumeCard from "./LegumeCard";
import MainIngredientCard from "./MainIngredientCard";

afterEach(cleanup);

describe("MainIngredinatCard component", () => {
  it("renders correctly", () => {
    const props = {
      name: "Poulpe",
      price: 20,
    };

    const { getByTestId, queryByTestId } = render(<MainIngredientCard props={props} />);

    expect(getByTestId("container")).toBeTruthy();
    expect(getByTestId("main-name").children[0]).toBe(props.name);
    expect(getByTestId("main-price").children[0]).toBe(`${props.price}`);
  });

  it("shows the quantity when clicked", () => {
    const props = {
      name: "Poulpe",
      price: 20,
    };

    const { getByTestId, queryByTestId } = render(
      <MainIngredientCard props={props} clickedCheese={props} />
    );

    expect(getByTestId("myQuantity").children[0]).toBe("1");
    expect(getByTestId("minusButton-test-id")).toBeTruthy();
    expect(getByTestId("plusButton-test-id")).toBeTruthy();
  });

  it("updates the quantity when plus button is pressed", () => {
    const props = {
      name: "Poulpe",
      price: 20,
    };

    const { getByTestId } = render(
      <MainIngredientCard props={props} clickedCheese={props} />
    );

    fireEvent.press(getByTestId("plusButton-test-id"));

    expect(getByTestId("myQuantity").children[0]).toBe("2");
  });

  it("updates the quantity when minus button is pressed", () => {
    const props = {
      name: "Poulpe",
      price: 20,
    };

    const { getByTestId } = render(
      <MainIngredientCard props={props} clickedCheese={props} />
    );

    fireEvent.press(getByTestId("minusButton-test-id"));

    expect(getByTestId("myQuantity").children[0]).toBe("0");
  });
});
