import React from "react";

import { StyleSheet, SafeAreaView, View, ViewStyle } from "react-native";

type ScreenProps = {
  style?: any; //ViewStyle
  children: React.ReactNode;
};

const Screen: React.FC<ScreenProps> = ({ children, style = {} }) => {
  return (
    <SafeAreaView style={[styles.screen, style]} testID="screen-test-id">
      <View style={[styles.view, style]} testID="view-screen-test-id">
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    // paddingTop: 10,
    marginHorizontal: 15,
  },
  view: {
    flex: 1,
  },
});

export default Screen;
