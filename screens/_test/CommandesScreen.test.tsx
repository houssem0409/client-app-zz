import React from "react";
import {
  render,
  fireEvent,
  cleanup,
  waitFor,
} from "react-native-testing-library";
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
    const { getByTestId} = render(<CommandesScreen />);

    const container = getByTestId("container-commandes-test-id");
    const onTheWayHead = getByTestId("commandes-screen-on-the-way-head-test-id");
    const historiqyeHead = getByTestId("commandes-screen-historique-head-test-id");
    const onTheWayComponent = getByTestId("commandes-screen-on-the-way-component-test-id");
    const historiqueComponents = getByTestId("commandes-screen-historique-components-test-id");


    expect(container).toBeTruthy();
    expect(onTheWayHead).toBeTruthy();
    expect(historiqyeHead).toBeTruthy();
    expect(onTheWayComponent).toBeTruthy();
    expect(historiqueComponents).toBeTruthy();

  });

});
