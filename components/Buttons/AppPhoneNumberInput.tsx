import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import React, { useState } from "react";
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
  countryCode?: any;
  setCountryCode?: any;
  countryShortName?: any;
  setCountryShortName?: any;
};

function AppPhoneNumberInput({
  defaultValue,
  onChangeText,
  placeholder,
  value,
  style = {},
  onSubmitEditing,
  returnKeyType = "go",
  isDarkKeybord = false,
  countryCode = "216",
  setCountryCode,
  countryShortName = "TN" , 
  setCountryShortName

}: AppPhoneNumberInputProps) {
  const [textInputColor, updateTextInputColor] = useState({
    selected: false,
  });

  // State to manage the selected country code

  console.log("ttt",  countryCode);

  return (
    <PhoneInput
      value={value}
      containerStyle={[
        {
          height: WINDOW_HEIGHT * 0.075,
          borderRadius: 16,
          width: "100%",
          overflow: "hidden",
          backgroundColor: themeColors.whiteColor,
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 1,
          borderColor: themeColors.grayBorderInput,
        },
        style,
      ]}
      flagButtonStyle={{
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 10,
      }}
      codeTextStyle={{
        textAlign: "center",
        height: "100%",
        fontSize: 12,
        fontFamily: font[400],
        color: themeColors.TextColor,
      }}
      textContainerStyle={{
        backgroundColor: themeColors.whiteColor,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 10,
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
      defaultCode={countryShortName} // Dynamically set the country code from state
      disableArrowIcon={false} // Allow user to open dropdown and select country code
      onChangeText={onChangeText}
      onChangeCountry={(country) => {
        // Update the countryCode when user selects a new country
        setCountryCode(country.callingCode[0]);
        setCountryShortName(country.cca2)
      }}
    />
  );
}

export default AppPhoneNumberInput;
