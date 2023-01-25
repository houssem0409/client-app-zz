import {
    render,
    fireEvent,
    cleanup,
    waitFor,
  } from "react-native-testing-library";
  
  import Toggle from "react-native-toggle-element";
  
import AppSwitch from "./AppSwitchButton";  
  afterEach(cleanup);
  beforeAll(cleanup);
  
  describe("AppSwitch", () => {
    it("renders same snapShot", async () => {
      const mockonPress = jest.fn();
      const initialState = false;
      const tree = render(<AppSwitch state={initialState} onPress={mockonPress} />);
      await waitFor(() => expect(tree).toMatchSnapshot());
    });
  
    it("should have the correct initial state", () => {
      const mockonPress = jest.fn();
      const initialState = false;
      const { UNSAFE_getByType } = render(
        <AppSwitch state={initialState} onPress={mockonPress}/>
      );
      const toggle = UNSAFE_getByType(Toggle);
      expect(toggle.props.value).toBe(initialState);
    });
  
    it("should update state when toggle is pressed", () => {
      const initialState = false;
      const mockonPress = jest.fn();
      const { UNSAFE_getByType , UNSAFE_getByProps } = render(
        <AppSwitch state={initialState} onPress={mockonPress} />
      );
      const toggle = UNSAFE_getByType(Toggle);
      
        
      fireEvent.press(toggle);
    
      expect(mockonPress).toHaveBeenCalled()
    });
  });
  