import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React from "react";

import { StyleProp, ViewStyle } from "react-native";

import PhoneInput from "react-native-phone-number-input";

import font from "../../config/font";
import { themeColors } from "../../utils/Theme/Colors";

type AppPhoneNumberInputProps = {
  defaultValue: string;
  onChangeText: (phoneNumber: string) => void;
  placeholder?: string;
  value: string;
  style?: StyleProp<ViewStyle>;
  returnKeyType?: any;
  onSubmitEditing?: () => void;
  withDarkTheme?: boolean;
  isDarkKeybord?: boolean;
  testID?: string;
};

function AppPhoneNumberInput({
  defaultValue,
  onChangeText,
  placeholder,
  value,
  style = {},
  onSubmitEditing,
  returnKeyType = "go",
  withDarkTheme = false,
  isDarkKeybord = false,
  testID,
}: AppPhoneNumberInputProps) {
  const [textInputColor, updateTextInputColor] = React.useState({
    selected: false,
  });

  return (
    <PhoneInput
      value={value}
      containerStyle={[
        {
          height: WINDOW_HEIGHT * 0.075,
          borderRadius: 16,
          width: "100%",
          overflow: "hidden",
          backgroundColor: "red",
          justifyContent: "center",
          alignItems: "center",
        },
        style,
      ]}
      flagButtonStyle={{
        display: "none",
      }}
      codeTextStyle={{
        height : "100%",
        fontSize: 16,
        fontFamily: font[400],
        color: themeColors.TextColor,
      
      }}
      textContainerStyle={{
        backgroundColor: themeColors.whiteColor,
        justifyContent: "center",
        alignItems: "center",
      }}
      textInputProps={{
        keyboardAppearance: isDarkKeybord ? "dark" : "default",
        keyboardType: "decimal-pad",
        placeholderTextColor: themeColors.grayBorderInput,
        selectionColor: themeColors.TextColor,
        onSelectionChange: (event) =>
          updateTextInputColor({
            selected:
              event.nativeEvent.selection.end !==
              event.nativeEvent.selection.start,
          }),
        returnKeyType: returnKeyType,
        onSubmitEditing: onSubmitEditing,
      }}
      textInputStyle={{
        justifyContent: "center",
        alignSelf: "center",
        alignItems: "center",
        height: "100%",
        fontSize: 16,
        fontFamily: font[400],
        color: textInputColor.selected
          ? themeColors.TextColor
          : themeColors.TextColor,
      }}
      placeholder={placeholder}
      layout="first"
      defaultValue={defaultValue}
      defaultCode="TN"
      disableArrowIcon={true}
      onChangeText={onChangeText}
    />
  );
}

export default AppPhoneNumberInput;
