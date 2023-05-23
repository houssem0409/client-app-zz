import React from "react";

import { TextInput, StyleSheet, View } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import IconCard from "../cards/iconCard/IconCard";


type IconDetails = {
  iconName: string;
  onIconPress: () => void;
};

type AppTextInputProps = {
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  style?: object;
  password?: boolean;
  placeholder?: string;
  onChangeText: (text: string) => void;
  value: string;
  returnKeyType?: "default" | "done" | "go" | "next" | "search" | "send";
  iconDetails?: IconDetails;
  onSubmitEditing?: () => void;
};

function AppTextInputSpecial({
  keyboardType,
  style,
  password,
  placeholder,
  onChangeText,
  value,
  returnKeyType,
  iconDetails,
  onSubmitEditing,
  ...optherProps
}: AppTextInputProps & Record<string, any>): JSX.Element {

  return (
    <View testID="AppTextInput--view-test-id">
      <TextInput
        testID="AppTextInput-test-id"
        {...optherProps}
        blurOnSubmit={false}
        onSubmitEditing={onSubmitEditing}
        keyboardType={keyboardType ?? "default"}
        style={[
          styles.input,
          style,
          {
            backgroundColor: "#FDFDFD",
            color: themeColors.TextColor,
          },
        ]}
        secureTextEntry={password}
        autoCapitalize="none"
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value}
        returnKeyType={returnKeyType ?? "default"}
        placeholderTextColor={themeColors.grayBorderInput}
        selectionColor={themeColors.TextColor}
        cursorColor={themeColors.TextColor}
      />
      {iconDetails && (
        <IconCard
          testID="AppTextInput-icon-test-id"
          style={styles.iconStyle}
          iconName={iconDetails?.iconName}
          color={themeColors.TextColor}
          size={22}
          onPress={iconDetails?.onIconPress}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    justifyContent: "center",
    alignItems: "flex-start",
    textAlign: "left",
    height: 50,
    paddingLeft: 15,
    // borderRadius: 12,
    borderTopLeftRadius : 9,
    borderBottomLeftRadius : 9,
    borderBottomRightRadius : 9,
    borderWidth : 1,
    fontSize: 16,
    borderColor : "#F5F5F5"
  },
  iconStyle: {
    position: "absolute",
    right: 11,
    top: 12.5,
  },
});

export default AppTextInputSpecial;
