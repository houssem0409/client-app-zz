import React from "react";

import { StyleSheet, View } from "react-native";

import Toggle from "react-native-toggle-element";
import { themeColors } from "../../utils/Theme/Colors";
import IconBox from "react-native-vector-icons/Octicons";
import IconDeliveryMode from "react-native-vector-icons/FontAwesome5";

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
  return (
    <View style={styles.wrapperView} testID="Toggle-test-id">
      <Toggle
      leftTitle="O"
        value={state}
        onPress={onPress}
        trackBar={{
          width: 80,
          height: 40,
          radius: 25,
          activeBackgroundColor: themeColors.ToggleGreyColor,
          inActiveBackgroundColor: themeColors.ToggleGreyColor,
        }}
        thumbButton={{
          width: 40,
          height: 40,
          radius: 30,
          activeBackgroundColor: themeColors.primaryViolet,
          inActiveBackgroundColor: themeColors.primaryColor,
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
    backgroundColor: "#EEEEEE",
    display: "flex",
    flexDirection: "row",
    width: 84,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
  },
});

export default AppSwitch;
