import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import SizeToppingBar from "./SizeToppingBar";

describe("SizeTopping component", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  const mockSetState = jest.fn();
  const mockSetModalFavoriteHidden = jest.fn();
  it("renders the container of the component", async () => {
    const { getByTestId } = render(
      <SizeToppingBar
        setState={mockSetState}
        setModalFavoriteHidden={mockSetModalFavoriteHidden}
      />
    );
    const container = getByTestId("container-test-id");
    await waitFor(() => expect(container).toBeTruthy());
  });

  it("make sure that the close modal is pressed  ", async () => {
    const { getByTestId } = render(
      <SizeToppingBar
        setState={mockSetState}
        setModalFavoriteHidden={mockSetModalFavoriteHidden}
      />
    );
      const closebtn = getByTestId("btn-close-modal-test-id")
      fireEvent.press(closebtn)
    await waitFor(() => {
      expect(mockSetModalFavoriteHidden).toHaveBeenCalledWith(true);
    });
  });

  it("make sure that the check size is pressed  ", async () => {
    const mockSetModalFavoriteHidden = jest.fn();


    const { getByTestId } = render(
      <SizeToppingBar
        setState={mockSetState}
        setModalFavoriteHidden={mockSetModalFavoriteHidden}
      />
    );

    const checkSize = getByTestId("size-text-click-test-id");
    fireEvent.press(checkSize);
    await waitFor(() => expect(mockSetState).toHaveBeenCalledWith("size"));
  });

});
