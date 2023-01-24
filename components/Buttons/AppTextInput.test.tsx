import { cleanup, fireEvent, render, waitFor } from "react-native-testing-library";

import AppTextInput from "./AppTextInput";


afterEach(cleanup);
beforeAll(cleanup);

describe("AppTextInput", () => {
  it("renders same snapShot", async () => {
    const tree = render(<AppTextInput >Test</AppTextInput>);
    await waitFor(() => expect(tree).toMatchSnapshot());
  });

  it("should render the correct number of line", () => {
    const { getByTestId } = render(<AppTextInput numberOfLines={1} >Test Text</AppTextInput>);
    const textInput = getByTestId("AppTextInput-test-id");
    console.log("number of line ===>",textInput.props.numberOfLines);
    
    expect(textInput.props.numberOfLines).toEqual(1);
  });


  it("should have the correct text align vertical", () => {
    const { getByTestId } = render(<AppTextInput textAlignVertical="center">Test Text</AppTextInput>);
    const text = getByTestId("AppTextInput-test-id");
    expect(text.props.textAlignVertical).toBe("center");
  });

  it("should render the correct placeholder text", () => {
    const { getByPlaceholder } = render(
      <AppTextInput
        placeholder="Test Placeholder"
        onChangeText={() => {}}
        value=""
      />
    );
    const input = getByPlaceholder("Test Placeholder");
    expect(input).toBeTruthy();
  });
  
  it("should update the value when text is entered", () => {
    const onChangeTextMock = jest.fn();
    const { getByTestId } = render(
      <AppTextInput onChangeText={onChangeTextMock} value="" />
    );
    const input = getByTestId("AppTextInput-test-id");
    fireEvent.changeText(input, "test text");

    expect(onChangeTextMock).toHaveBeenCalledWith("test text");
  });
   it("should update the value when text is entered", () => {
    const onChangeTextMock = jest.fn();
    const {getByTestId} = render(
      <AppTextInput onChangeText={onChangeTextMock} value=""/>
    );
    const input = getByTestId("AppTextInput-test-id");
    fireEvent.changeText(input, "test text")
    expect(onChangeTextMock).toHaveBeenCalledWith('test text')
   })


});
