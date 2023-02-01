import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import SaveAsFavoriteCard from "./SaveAsFavoriteCard";

describe("ModalStore component", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = { navigate: jest.fn(), onNavigateSetState: jest.fn() };
    React.useContext = jest.fn(() => mockNavigation);
  });
  const mockSetModalSaveHidden = jest.fn();
  const mockModalsavehidden = false;
  const sellingType = "delivery";
  it("renders correctly", async () => {
    const { getByTestId, getAllByTestId } = render(
      <SaveAsFavoriteCard
        setModalSaveHidden={mockSetModalSaveHidden}
        modalsavehidden={mockModalsavehidden}
        sellingType={sellingType}
      />
    );

    const container = getByTestId("container-save-as-test-id");

    expect(container).toBeTruthy();
  });

  it("make sure that the modal close when X button in pressed ", async () => {
    const { getByTestId, getAllByTestId } = render(
      <SaveAsFavoriteCard
        setModalSaveHidden={mockSetModalSaveHidden}
        modalsavehidden={mockModalsavehidden}
        sellingType={sellingType}
      />
    );

    const btnClose = getByTestId("btn-close-modal-test-id");
    fireEvent.press(btnClose);

    await waitFor(() => {
      expect(mockSetModalSaveHidden).toBeCalledWith(false);
    });
  });
});
