import React from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react-native";
import AutorisationScreen from "../AutorisationScreen";
import { CommandesScreen } from "../CommandesScreen";
import {data} from "../CommandesScreen"
afterEach(cleanup);
describe("Commandes Screen ", () => {
  let mockNavigation: any;
  beforeEach(() => {
    mockNavigation = {
      navigate: jest.fn(),
      openDrawer: jest.fn(),
      onNavigateSetState: jest.fn(),
    };
    React.useContext = jest.fn(() => mockNavigation);
  });
  it("renders correctly", () => {
    const { getByTestId, queryByTestId } = render(<CommandesScreen />);

    const container = getByTestId("container-commandes-test-id");
    const onTheWayHead = getByTestId("on-the-way-head-test-id");
    const historiqyeHead = getByTestId("historique-head-test-id");
    const onTheWayComponent = getByTestId("on-the-way-component-test-id");
    const historiqueComponents = getByTestId("historique-components-test-id");


    expect(container).toBeTruthy();
    expect(onTheWayHead).toBeTruthy();
    expect(historiqyeHead).toBeTruthy();
    expect(onTheWayComponent).toBeTruthy();
    expect(historiqueComponents).toBeTruthy();

  });

});
