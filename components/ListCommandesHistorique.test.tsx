import ListCommandesHistorique from "./ListCommandesHistorique";
import {
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "react-native-testing-library";
import { data } from "../screens/CommandesScreen";
describe("PanierContentCard", () => {
  const mockData = data;
  it("make sure that the component render correctly", async () => {
    const { getByTestId, getAllByTestId } = render(
      <ListCommandesHistorique data={mockData} />
    );

    const containCardCommndes = getByTestId("container-list-commandes-test-id");

    expect(containCardCommndes).toBeTruthy();
  });
  it("make sure the commandes in historique render the exact number of cards", async () => {
    const { getByTestId, getAllByTestId } = render(
      <ListCommandesHistorique data={mockData} />
    );

    const containCardCommndes = getAllByTestId("historique-components-test-id");

    expect(containCardCommndes.length).toBe(mockData.length);
  });
});
