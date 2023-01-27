import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import ModePayementCard from "../ModePayementCard";
import Toggle from "react-native-toggle-element";


describe("ModePayementCard test render", () => {
    it("renders same snapShot", async () => {
        const tree = render(<ModePayementCard  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
      it("renders the correct structure", () => {
        const { getByTestId } = render(<ModePayementCard  />);
    
        const payer = getByTestId("payer-test-btn-id");
        const payerWallet = getByTestId("payer-wallet-btn-test-id");
        const Recharger = getByTestId("recharger-btn-test-id");
        const insuffisant = getByTestId("soldeInsuffissant-test-id")
        expect(payer).toBeTruthy()
        expect(payerWallet).toBeTruthy();
        expect(Recharger).toBeTruthy();
        expect(insuffisant).toBeTruthy();

    });

});
