import React from "react";

import { StyleSheet, View } from "react-native";

import Toggle from "react-native-toggle-element";
import { themeColors } from "../../utils/Theme/Colors";
import IconBox from "react-native-vector-icons/Octicons";
import IconDeliveryMode from "react-native-vector-icons/FontAwesome5";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";

type AppSwitchProps = {
  onPress?: () => void;
  state: boolean;
  switchWidth?: number;
  switchHeight?: number;
};


const AppSwitch: React.FC<AppSwitchProps> = ({
  onPress = () => {},
  state,
  switchWidth = 25,
  switchHeight = 12,
}) => {
  const { setSellingType, sellingType, toggleValue, setToggleValue } =
React.useContext(TodoContext) as TodoContextType;
console.log("toggle +++++ ",toggleValue);
 
  return (
    <View
      style={[
        toggleValue
          ? { backgroundColor: themeColors.fifthColor }
          : { backgroundColor: themeColors.whiteColor },
        styles.wrapperView,
      ]}
      testID="Toggle-test-id"
    >
      <Toggle
        leftTitle="O"
        value={false}
        onPress={onPress}
        trackBar={{
          width: 80,
          height: 40,
          radius: 25,
          activeBackgroundColor: themeColors.whiteColor,
          inActiveBackgroundColor: themeColors.fifthColor,
        }}
        thumbButton={{
          width: 40,
          height: 40,
          radius: 30,
          activeBackgroundColor: themeColors.pickupBtn,
          inActiveBackgroundColor: themeColors.tertiary,
        }}
        leftComponent={<IconDeliveryMode name="pizza-slice" size={18} />}
        rightComponent={
          <IconBox name="inbox" size={22} style={{ alignSelf: "center" }} />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
  },
  wrapperView: {
    display: "flex",
    flexDirection: "row",
    width: 84,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
  },
});

export default AppSwitch;
