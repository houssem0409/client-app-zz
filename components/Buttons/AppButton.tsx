import { themeColors } from "../../utils/Theme/Colors";
import React from "react";

import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

import AppText from "./AppText";

interface AppButtonProps {
  title: string;
  onPress?: () => void;
  color?: string;
  style?: StyleProp<ViewStyle>;
  width?: string;
  textColor?: string;
  fontWeigth?: string | number;
  textWeight?: number;
  fontSize?: number;
  disabled?: boolean;
  withShadow?: boolean;
  testID?: string;

}

const AppButton: React.FC<AppButtonProps> = ({
  title = "",
  onPress = () => {},
  color,
  style = {},
  width = "100%",
  textColor,
  fontWeigth = 400,
  fontSize = 14,
  disabled = false,
  withShadow = false,
  testID,
  ...otherProps
}) => {
  return (
    <TouchableOpacity
    testID={testID ?? "AppButton-test"}
      disabled={disabled}
      style={style}
      onPress={onPress}
      {...otherProps}
    >
      <AppText
        testID="AppText-wrapper-inside-AppButton"
        numberOfLines={1}
        color={textColor ?? themeColors.TextColor}
        fontSize={fontSize}
        fontWeight={fontWeigth}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 7,
    height: "auto",
    minHeight: 40,
    maxWidth: "100%",
  },
  text: {
    textTransform: "capitalize",
  },
});

export default AppButton;
