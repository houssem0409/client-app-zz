import React from "react";

import { Text, StyleProp, TextStyle, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import font from "../../config/font";
import { themeColors } from "../../utils/Theme/Colors";

// import font from "../../config/font";

type AppTextProps = {
  textAlignVertical? : any;
  onFocus? : () => {}
  name? : string;
  onChange? : () => {};
  onBlur? : () => {};
  label? : string;
  placeholder? : string;
  enableOrder? : boolean;
  focus? : boolean;
  scanner? : boolean;
  file? : boolean;
  lookup? : object;
  picker? : boolean;
  displayMode? : boolean;
  mock? : any;
  autoCapitalize? : string;
  enableReset? : boolean;
  onChangeText? : any;
  onSelectPicker? : () => {};
  validateSingleField? : () => {} ;
  readOnly? : boolean;
  containerID? : any;
  hidden? : boolean;
  secureTextEntry? : any;
  capitalize? : any;
  keyboardType? : any;
  backgroundColors? : any;
  activeMultiLine? : any;
  displayRequired? : boolean;
  calculateRequired? : () => {};
  getChangedValue? : () => {};
  onFieldTouched? : () => {};
  pickerTitle? : boolean;
  isLogin? : boolean;
  inputStyle? : {};
  value? : any;
  numberofLines? : number;
  testID? : string;

};

function AppTextInput(props : AppTextProps & Record<string, any>) {
    const {
        textAlignVertical = "",
        onFocus = () => {},
        name = "",
        onChangeOrder = () => {},
        onBlur = () => {},
        label,
        placeholder,
        enableOrder = false,
        focus = false,
        scanner = false,
        file = false,
        lookup = { defined: false },
        picker = false,
        displayMode = false,
        mock = null,
        autoCapitalize = "none",
        enableReset = true,
        onChangeText ,
        onSelectPicker = () => {},
        validateSingleField = () => {},
        readOnly = false,
        containerID,
        hidden = false,
        secureTextEntry,
        capitalize,
        keyboardType,
        backgroundColors,
        activeMultiLine,
        displayRequired = false,
        calculateRequired = () => {},
        getChangedValue = () => {},
        onFieldTouched = () => {},
        pickerTitle = false,
        isLogin = false,
        inputStyle = {},
        value ,
        numberofLines = 1,
        testID
      } = props;
    
    
  return (
    <View
    >

        <TextInput
          testID={testID ?? "AppTextInput-test-id"}
                numberOfLines={numberofLines}
                textAlignVertical={textAlignVertical}
                placeholder={placeholder}
                style={[inputStyle]}
                onChangeText={onChangeText}
                onBlur={onBlur}
                value={value}
              />
    </View>
  );
}

export default AppTextInput;
