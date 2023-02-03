import { cleanup, render, waitFor } from "react-native-testing-library";

import AppText from "./AppText";


afterEach(cleanup);
beforeAll(cleanup);

describe("AppText", () => {
  it("renders same snapShot", async () => {
    const {getByTestId} = render(<AppText>Test</AppText>);
    await waitFor(() => expect(getByTestId("AppText-test-id")).toBeTruthy());
  });

  it("should render the correct text", () => {
    const { getByTestId } = render(<AppText>Test Text</AppText>);
    const text = getByTestId("AppText-test-id");
    expect(text.props.children).toBe("Test Text");
  });



  it("should have the correct font size", () => {
    const { getByTestId } = render(<AppText fontSize={20}>Test Text</AppText>);
    const text = getByTestId("AppText-test-id");
    expect(text.props.style[1]).toMatchObject({
      fontSize: 20,
    });
  });




});
