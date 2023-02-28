import React from "react";

import { StyleSheet, View } from "react-native";

import Constants from "expo-constants";

import { NavigationContext } from "@react-navigation/native";

import IconCard from "../cards/iconCard/IconCard";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";


type CustomHeaderProps = {
  thirdIcon?: {
    iconName: string;
    iconColor: string;
    onPress: () => void;
  };
  title?: string;
  navigationGoBackScreenName?: string;
};

const CustomHeader: React.FC<CustomHeaderProps> = ({
  thirdIcon,
  title = "Ttitle Here",
}) => {
  const navigation = React.useContext(NavigationContext);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: themeColors.whiteColor,
        },
      ]}
      testID="container-customHeader-test-id"
    >
      <View style={styles.iconContainer}>
        <IconCard
          testID="goBack-icon-customHeader-test-id"
          iconName="chevron-back"
          color={themeColors.whiteColor}
          size={26}
          onPress={() => navigation.goBack()}
        />
      </View>
      <View style={styles.titleContainer}>
        <AppText
          fontSize={16}
          fontWeight={700}
          testID="title-text-customHeader-test-id"
        >
          {title}
        </AppText>
      </View>
      {thirdIcon && (
        <View style={styles.thirdIconContainer}>
          <IconCard
            testID="third-icon-customHeader-test-id"
            iconName={thirdIcon.iconName ?? "help"}
            color={thirdIcon.iconColor ?? themeColors.whiteColor}
            size={20}
            onPress={thirdIcon.onPress}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 56,
    marginTop: Constants.statusBarHeight,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "absolute",
    left: 10,
    zIndex: 1000,
  },
  titleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  thirdIconContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    position: "absolute",
    right: 10,
    zIndex: 10,
  },
});

export default CustomHeader;
