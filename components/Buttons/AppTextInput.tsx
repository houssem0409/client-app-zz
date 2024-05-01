import React from "react";

import { GestureHandlerRootView, TextInput } from "react-native-gesture-handler";

type AppTextProps = {
  textAlignVertical?: any;
  onBlur?: () => {};
  placeholder?: string;
  onChangeText?: any;
  inputStyle?: {};
  value?: any;
  numberofLines?: number;
  testID?: string;
  inRef?: any
};

function AppTextInput(props: AppTextProps & Record<string, any>) {
  const {
    textAlignVertical = "",
    onBlur = () => {},
    placeholder,
    onChangeText,
    inputStyle = {},
    value,
    numberofLines = 1,
    testID,
    inRef
  } = props;

  return (
    <GestureHandlerRootView>
      <TextInput
        ref={inRef}
        testID={testID ?? "AppTextInput-test-id"}
        numberOfLines={numberofLines}
        textAlignVertical={textAlignVertical || "center"}
        placeholder={placeholder}
        style={[inputStyle]}
        onChangeText={onChangeText}
        onBlur={onBlur}
        value={value}
        
      />
    </GestureHandlerRootView>
  );
}

export default AppTextInput;
