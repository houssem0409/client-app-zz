import React from "react";

import { Text, StyleProp, TextStyle, View } from "react-native";
import font from "../../config/font";
import { themeColors } from "../../utils/Theme/Colors";

// import font from "../../config/font";

type AppTextProps = {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  fontWeight?: number | string;
  fontSize?: number;
  color?: string;
};

function AppText({
  children,
  style = {},
  fontWeight = 700,
  fontSize = 14,
  color,
  testID,

  ...otherProps
}: AppTextProps & Record<string, any>) {
    
  return (

    <Text
    testID={testID ?? "AppText-test-id"}
      style={[
        fontWeight == 700 ? {
            fontFamily: font[700],

        }:
        {

            fontFamily: font[400],
        },
        {
          fontSize: fontSize,
          color: color ?? themeColors.TextColor,
          
        },
        style
        ,
        {
          color : color
        }
      ]}
       
      {...otherProps}
    >
      {children}
    </Text>
  );
}

export default AppText;
