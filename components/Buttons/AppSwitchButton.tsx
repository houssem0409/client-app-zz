import React from "react";

import { Image, Pressable, StyleSheet, Switch, Text, View } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";
import IconBox from "react-native-vector-icons/Octicons";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";

type AppSwitchProps = {
  onPress?: () => void;
  state: boolean;
  switchWidth?: number;
  switchHeight?: number;
};

const AppSwitch: React.FC<AppSwitchProps> = ({ onPress = () => {} }) => {
  const { toggleValue } = React.useContext(TodoContext) as TodoContextType;

  return (
    <View>
      <Pressable
        style={[
          toggleValue
            ? { backgroundColor: themeColors.fifthColor }
            : { backgroundColor: themeColors.whiteColor },
          styles.wrapperView,
        ]}
        testID="Toggle-test-id"
      >
        <Switch
          style={[
            toggleValue ? { marginRight: 0 } : { marginLeft: 0 },
            { transform: [{ scaleX: 2.2 }, { scaleY: 2 }] },
          ]}
          trackColor={{
            false: themeColors.fifthColor,
            true: themeColors.whiteColor,
          }}
          thumbColor={
            toggleValue ? themeColors.pickupBtn : themeColors.tertiary
          }
          ios_backgroundColor="#3e3e3e"
          onValueChange={onPress}
          value={toggleValue}
        />
      </Pressable>
      <View
        style={[
          !toggleValue ? { paddingLeft: "35%" } : { paddingLeft: "55%" },
          {
            position: "absolute",
            alignSelf: "flex-start",
            justifyContent: "flex-start",
            width: "50%",
            paddingTop: 3,
          },
        ]}
      >
        <Image source={require("./../../assets/Icon-delivery.png")} />
      </View>
      <View
        style={[
          !toggleValue ? { paddingRight: "45%" } : { paddingRight: "15%" },
          {
            position: "absolute",
            alignSelf: "flex-end",
            justifyContent: "flex-end",
            width: "50%",
            paddingTop: 3,
          },
        ]}
      >
        <IconBox name="inbox" size={18} style={{ alignSelf: "center" }} />
      </View>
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
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
    marginHorizontal: 25,
  },
});

export default AppSwitch;
