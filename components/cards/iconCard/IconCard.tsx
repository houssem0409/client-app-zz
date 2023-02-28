import React from "react";

import { View } from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import { themeColors } from "../../../utils/Theme/Colors";


type Props = {
  onPress?: () => void;
  onLongPress?: () => void;
  size?: number;
  color?: string;
  iconName: string;
  backgroundColor?: string;
  style?: object;
  disabled?: boolean;
  testID?: string;
};

const IconCard: React.FC<Props> = ({
  onPress = () => {},
  onLongPress = () => {},
  size = 20,
  color,
  iconName = "help",
  backgroundColor,
  style = {},
  disabled = false,
  testID,
}) => {
  return (
    <View
      style={[
        backgroundColor && {
          backgroundColor: backgroundColor,
          width: size + 10,
          height: size + 10,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
        },
        style,
      ]}
      testID={"icon-wrapper-test-id"}
    >
      <Ionicons
        testID={testID ?? "icon-test-id"}
        disabled={disabled}
        name={iconName}
        size={size}
        color={color ?? themeColors.whiteColor}
        onPress={onPress}
        onLongPress={onLongPress}
      />
    </View>
  );
};

export default IconCard;
