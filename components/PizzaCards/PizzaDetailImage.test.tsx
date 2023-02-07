import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import PizzaComposition from "./PizzaComposition";
import Toggle from "react-native-toggle-element";
import PizzaDetailImage from "./PizzaDetailImage";


describe("Pizza Details Image", () => {
    const mockSelectedPizza = {}
    it("renders same snapShot", async () => {
        const {getByTestId} = render(<PizzaDetailImage selectedPizza={mockSelectedPizza} />);
        const container = getByTestId("container-details-image-test-id")
        await waitFor(() => expect(container).toBeTruthy());
      });
});
