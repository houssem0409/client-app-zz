import React from "react";

import { StyleSheet, View } from "react-native";

import IconCard from "../cards/iconCard/IconCard";

import { BlurView } from "@react-native-community/blur";



import Toast from "react-native-toast-notifications";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

const CustomToast = () => {

  return (
    <Toast
      ref={(ref) => (global["toast"] = ref)}
      placement="top"
      duration={5000}
      animationType="slide-in"
      animationDuration={250}
      offset={50}
      swipeEnabled={true}
      renderType={{
        notification: (toast) => {
          return (
            <View
              testID="toast-content-container"
              style={[
                styles.container,
                {
                  borderColor:
                    toast.data.type.toUpperCase() === "ERROR"
                      ? themeColors.cancelOrder
                      : toast.data.type.toUpperCase() === "SUCCESS"
                      ? themeColors.btnGreen
                      : themeColors.TextColor,
                },
              ]}
            >
              <BlurView
                testID="toast-content-blur-view"
                style={styles.blurViewStyle}
                blurType="xlight" 
                blurAmount={1}
              />
              <View testID="toast-content-text-content">
                <View
                  style={styles.rowContainer}
                  testID="toast-content-title-container"
                >
                  <AppText
                    fontSize={19}
                    fontWeight={900}
                    testID="toast-content-title-text"
                  >
                    {toast.message}
                  </AppText>
                  {toast.data.showCurrencyNextToTitle && (
                    <AppText
                      fontWeight={900}
                      fontSize={12}
                      testID="toast-content-title-currency-text"
                    >
                      {" DT"}
                    </AppText>
                  )}
                </View>
                <AppText
                  fontSize={16}
                  style={styles.messageTextStyle}
                  testID="toast-content-description-text"
                >
                  {toast.data.description}
                </AppText>
              </View>
              <View>
                <IconCard
                  testID="toast-content-close-icon"
                  iconName="close"
                  size={18}
                  color={themeColors.TextColor}
                  onPress={() => toast.onHide()}
                />
              </View>
            </View>
          );
        },
      }}
    />
  );
};

export default CustomToast;

const styles = StyleSheet.create({
  blurViewStyle: {
    position: "absolute",
    zIndex: 0,
    height: 1000,
    width: 1000,
  },
  container: {
    position: "absolute",
    overflow: "hidden",
    zIndex: 100,
    marginVertical: 6,
    height: 80,
    width: "90%",
    padding: 15,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 12,
    borderWidth: 2,
    flexDirection: "row",
  },
  rowContainer: {
    flexDirection: "row",
  },
  messageTextStyle: {
    marginTop: 10,
    marginBottom: 12,
  },
});
