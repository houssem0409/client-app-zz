import React from "react";

import { View, StyleSheet, Dimensions } from "react-native";

import Modal from "react-native-modal";

import { BlurView } from "@react-native-community/blur";

import IconCard from "../cards/iconCard/IconCard";


import { PopUpButtonPropsType } from "../../utils/interfaces/PopUpButtonPropsType";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";
import AppButton from "../Buttons/AppButton";

type IconProps = {
  iconName?: string;
  iconColor?: string;
};

type PopUpProps = {
  visible?: boolean;
  children: React.ReactNode;
  iconProps: IconProps;
  buttonProps?: PopUpButtonPropsType;
  onClosePress?: () => void;
  title: string;
  testID?: string;
};

const { height: phoneHeigth, width: phoneWidth } = Dimensions.get("window");

const PopUp: React.FC<PopUpProps> = ({
  visible = true,
  children,
  iconProps,
  buttonProps,
  onClosePress = () => {},
  title,
  testID,
}) => {
  const { iconName = "help", iconColor = "black" } = iconProps;

  return (
    <Modal
      testID={testID ?? "pop-up-modal-container"}
      isVisible={visible}
      deviceWidth={phoneWidth}
      deviceHeight={phoneHeigth}
      style={styles.modalStyle}
      avoidKeyboard={true}
      coverScreen={true}
      supportedOrientations={["portrait", "landscape"]}
      customBackdrop={<></>}
      hasBackdrop={false}
      animationIn={"fadeIn"}
      animationInTiming={300}
      animationOutTiming={8}
      onBackButtonPress={onClosePress}
    >
      <BlurView
        blurType={"chromeMaterialLight"}
        style={styles.blurViewStyle}
        blurAmount={100}
        testID="blur-view-pop-up"
      />

      <View style={styles.container} testID="pop-up-content-container">
        <View style={[styles.closeIconContainer]}>
          <IconCard
            iconName="close-circle"
            color={"white"}
            onPress={onClosePress}
            size={phoneHeigth * 0.035}
            testID="pop-up-close-icon"
          />
        </View>

        <View style={styles.allModalContainer}>
          <View style={styles.popUpIcon}>
            <IconCard
              iconName={iconName}
              color={iconColor}
              size={(phoneHeigth + phoneHeigth) * 0.033}
              testID="pop-up-content-icon"
            />
          </View>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: themeColors.profileInputBgColor,
              },
             {
                borderColor: themeColors.grayBorderInput,
                borderWidth: 2,
              },
            ]}
          >
            <AppText
              fontSize={20}
              style={styles.titleStyle}
              fontWeight={900}
              testID="pop-up-title-text"
            >
              {title.toUpperCase()}
            </AppText>
            <View
              style={styles.contentContainer}
              testID="pop-up-children-container"
            >
              {children}
            </View>
          </View>

          {buttonProps?.twoButtons ? (
            <View style={styles.buttonsContainer}>
              <AppButton
                testID="pop-up-first-button"
                withShadow={true}
                style={{
                  ...buttonProps?.twoButtons?.leftButton?.style,
                }}
                title={buttonProps?.twoButtons?.leftButton?.title}
                color={buttonProps?.twoButtons?.leftButton?.color}
                onPress={buttonProps?.twoButtons?.leftButton?.onPress}
                textColor={buttonProps?.twoButtons?.leftButton?.textColor}
                width={"49%"}
              />
              <AppButton
                testID="pop-up-second-button"
                width={"49%"}
                withShadow={true}
                style={{
                  ...buttonProps?.twoButtons?.rightButton?.style,
                }}
                title={buttonProps?.twoButtons?.rightButton?.title}
                color={buttonProps?.twoButtons?.rightButton?.color}
                onPress={buttonProps?.twoButtons?.rightButton?.onPress}
                textColor={buttonProps?.twoButtons?.rightButton?.textColor}
              />
            </View>
          ) : (
            buttonProps?.oneButton && (
              <View style={styles.buttonsContainer}>
                <AppButton
                  testID="pop-up-one-button"
                  withShadow={true}
                  style={buttonProps.oneButton.style}
                  title={buttonProps.oneButton.title}
                  color={buttonProps.oneButton.color}
                  onPress={buttonProps.oneButton.onPress}
                  textColor={buttonProps.oneButton.textColor}
                />
              </View>
            )
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    marginTop: -40,
  },
  modalStyle: {
    margin: 0,
  },
  blurViewStyle: {
    position: "absolute",
    zIndex: 0,
    width: phoneWidth,
    height: phoneHeigth,
    bottom: 0,
    right: 0,
    left: 0,
  },
  closeIconContainer: {
    position: "absolute",
    top: 70,
    left: 10,
  },
  allModalContainer: {
    marginTop: phoneHeigth * 0.1,
  },
  popUpIcon: {
    position: "absolute",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
    zIndex: 1,
    backgroundColor: "#C7E7E0",
    width: phoneWidth * 0.2,
    height: phoneWidth * 0.2,
    borderRadius: phoneWidth * 0.2,
    shadowColor: "#C7E7E0",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  modalContainer: {
    alignSelf: "center",
    marginTop: phoneHeigth * 0.05,
    borderRadius: 12,
    paddingHorizontal: 6,
    width: "94%",
    minHeight: phoneHeigth * 0.1,
  },
  titleStyle: {
    textAlign: "center",
    paddingHorizontal: 40,
    marginTop: phoneHeigth * 0.1,
  },
  contentContainer: {
    marginTop: 20,
    maxHeight: "62%",
    width: "94%",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "94%",
    marginTop: 10,
    alignSelf: "center",
  },
});

export default PopUp;
