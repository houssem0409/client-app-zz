import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import DefaultPizzaCommande from "./DefaultPizzaCommande";

describe("SizeTopping component", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  const mockSetMyQuantity = jest.fn();
  const mockSetPizzaSize = jest.fn();
  it("renders the container of the component", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );
    const container = getByTestId("container-test-id");
    await waitFor(() => expect(container).toBeTruthy());
  });

  it("make sure that the S button is pressed  ", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );
    const Sbtn = getByTestId("S-btn-test-id");
    fireEvent.press(Sbtn);
    await waitFor(() => {
      expect(mockSetPizzaSize).toHaveBeenCalledWith("S");
    });
  });

  it("make sure that the M button is pressed   ", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );

    const Mbtn = getByTestId("M-btn-test-id");
    fireEvent.press(Mbtn);
    await waitFor(() => {
      expect(mockSetPizzaSize).toHaveBeenCalledWith("M");
    });
  });
  it("make sure that the L button is pressed   ", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );

    const Lbtn = getByTestId("L-btn-test-id");
    fireEvent.press(Lbtn);
    await waitFor(() => {
      expect(mockSetPizzaSize).toHaveBeenCalledWith("L");
    });
  });

  it("make sure that the minus button is pressed   ", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );

    const minusBtn = getByTestId("minus-btn-test-id");
    fireEvent.press(minusBtn);
    await waitFor(() => {
      expect(mockSetMyQuantity).toHaveBeenCalled();
    });
  });
  it("make sure that the maximus button is pressed   ", async () => {
    const { getByTestId } = render(
      <DefaultPizzaCommande
        setPizzaSize={mockSetPizzaSize}
        setMyQuantity={mockSetMyQuantity}
      />
    );

    const maximus = getByTestId("maximus-btn-test-id");
    fireEvent.press(maximus);
    await waitFor(() => {
      expect(mockSetMyQuantity).toHaveBeenCalled();
    });
  });
});
