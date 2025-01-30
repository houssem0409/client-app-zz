import React from "react";
import { View, StyleSheet, Dimensions, Pressable } from "react-native";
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
  buttonProps,
  onClosePress = () => {},
  title,
  testID,
}) => {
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
        blurAmount={15}
        testID="blur-view-pop-up"
      />

     
      <View style={styles.container} testID="pop-up-content-container">
        <View style={[styles.closeIconContainer]}>
          <IconCard
            iconName="close"
            color={"white"}
            onPress={onClosePress}
            size={phoneHeigth * 0.035}
            testID="pop-up-close-icon"
          />
        </View>

        <View style={styles.allModalContainer}>
          <View
            style={[
              styles.modalContainer,
              {
                backgroundColor: themeColors.profileInputBgColor,
              },
              {
                borderColor: themeColors.grayBorderInput,
              },
            ]}
          >
            <AppText
              fontSize={18}
              style={styles.titleStyle}
              fontWeight={700}
              testID="pop-up-title-text"
            >
              {title}
            </AppText>
            <View
              style={styles.contentContainer}
              testID="pop-up-children-container"
            >
              {children}
            </View>
            {buttonProps?.twoButtons ? (
              <View style={styles.btnsContainer}>
                <Pressable
                  style={styles.cancelBtn}
                  onPress={buttonProps?.twoButtons?.leftButton?.onPress}
                >
                  <AppText style={{ alignSelf: "center", textAlign: "center" }}>
                    Refuser
                  </AppText>
                </Pressable>
                <Pressable
                  onPress={buttonProps?.twoButtons?.rightButton?.onPress}
                  style={styles.confirmBtn}
                >
                  <AppText style={{ alignSelf: "center", textAlign: "center" }}>
                    Accepter
                  </AppText>
                </Pressable>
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
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    marginTop: -60,
    height: "auto",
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
    height : "auto",
    backgroundColor : themeColors.profileInputBgColor,
    width : "98%",
    alignSelf : "center",
    borderRadius : 9,
    justifyContent : "flex-start"
  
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
    paddingHorizontal: 6,
    width: "94%",
    maxHeight : "70%",
    height: "auto",
    alignItems : "center"
  },
  titleStyle: {
    textAlign: "center",
    paddingHorizontal: 40,
    marginTop: phoneHeigth * 0.03,
  },
  contentContainer: {
    // marginTop: 20,
    width: "94%",
    paddingHorizontal: 20,
    paddingVertical: 20,
    height : "auto",
    minHeight : "50%",
     
    // paddingBottom: 20,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "94%",
    // marginTop: 10,
    alignSelf: "center",
  },
  btnsContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 15,

  },
  cancelBtn: {
    height: "45%",
    width: "45%",
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    borderRadius: 9,
  },
  confirmBtn: {
    height: "45%",
    width: "45%",
    backgroundColor: themeColors.yellowGold,
    justifyContent: "center",
    borderRadius: 9,
  },
});

export default PopUp;
