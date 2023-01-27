import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import OrderAcceptedCard from "../OrderAcceptedCard";


describe("OrderAcceptedCard test render", () => {
    it("renders same snapShot", async () => {
        const tree = render(<OrderAcceptedCard  />);
        await waitFor(() => expect(tree).toMatchSnapshot());
      });
      it("make sure that you render the component OrderAccepted " , async () => {

        const {getByTestId} = render (<OrderAcceptedCard/>)

        const wrapper = getByTestId("OrderAccepted-test-id")

        expect(wrapper).toBeTruthy()
      })
});
