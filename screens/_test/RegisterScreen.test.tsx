// import React from "react";
// import {
//   render,
//   fireEvent,
//   cleanup,
//   waitFor,
// } from "react-native-testing-library";
// import AutorisationScreen from "../AutorisationScreen";
// import { CommandesScreen } from "../CommandesScreen";
// import RegisterScreen from "../RegisterScreen";
// afterEach(cleanup);
// describe("Recharge-screen Screen ", () => {
//   let mockNavigation: any;
//   beforeEach(() => {
//     mockNavigation = {
//       navigate: jest.fn(),
//       openDrawer: jest.fn(),
//       onNavigateSetState: jest.fn(),
//       goBack : jest.fn()
//     };
//     React.useContext = jest.fn(() => mockNavigation);
//   });
//   it("renders correctly", () => {
//     const { getByTestId } = render(<RegisterScreen />);

//     const container = getByTestId("Register-screen-container-test-id");

//     expect(container).toBeTruthy();

//   });

// //   it("renders correctly", async () => {
// //     const { getByTestId } = render(<RechargeScreen navigation={mockNavigation} />);

// //     const btn = getByTestId("Recharge-screen-goBack-btn-test-id");

// //     fireEvent.press(btn);
// //     await waitFor(() => {
// //       expect(mockNavigation.navigate).toBeCalledWith("WalletHome");
// //     });
// //   });
// });
