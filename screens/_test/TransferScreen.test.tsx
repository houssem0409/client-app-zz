// import React from "react";
// import {
//   render,
//   fireEvent,
//   cleanup,
//   waitFor,
// } from "react-native-testing-library";
// import AutorisationScreen from "../AutorisationScreen";
// import { CommandesScreen } from "../CommandesScreen";
// import { data } from "../CommandesScreen";
// import { TransferScreen } from "../TransferScreen";
// afterEach(cleanup);
// describe("Transfer Screen render ", () => {
//   let mockNavigation: any;
//   beforeEach(() => {
//     mockNavigation = {
//       navigate: jest.fn(),
//       openDrawer: jest.fn(),
//       onNavigateSetState: jest.fn(),
//     };
//     React.useContext = jest.fn(() => mockNavigation);
//   });
//   it("renders correctly", () => {
//     const { getByTestId } = render(<TransferScreen />);

//     const container = getByTestId("Transfer-screen-container-test-id");
//     const goBackBtn = getByTestId("Transfer-screen-btn-goBack-test-id");
//     const title = getByTestId("Tansfer-screen-title-test-id");
//     const input = getByTestId(
//       "Transfer-screen-Qr-code-input-amount-wrapper-test-id"
//     );
//     const inputWrapper = getByTestId(
//       "Transfer-screen-text-input-wrapper-test-id"
//     );
//     const table = getByTestId("Transfer-screen-Qr-names-table-test-id");
//     const btn = getByTestId("Transfer-screen-btn-transfer-test-id");

//     expect(container).toBeTruthy();
//     expect(goBackBtn).toBeTruthy();
//     expect(title).toBeTruthy();
//     expect(input).toBeTruthy();
//     expect(inputWrapper).toBeTruthy();
//     expect(table).toBeTruthy();
//     expect(btn).toBeTruthy();
//   });

//   it("make sure that navigate to scanner screen ", async () => {
//     const { getByTestId } = render(
//       <TransferScreen navigation={mockNavigation} />
//     );

//     const btnScanner = getByTestId(
//       "Transfer-screen-Qr-code-scanner-btn-test-id"
//     );

//     fireEvent.press(btnScanner);

//     await waitFor(() => {
//       expect(mockNavigation.navigate).toBeCalledWith("QrCodeScanner");
//     });
//   });
// });
