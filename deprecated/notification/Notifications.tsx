// import React from "react";

// import { Dimensions, StyleSheet, View } from "react-native";

// import Modal from "react-native-modal";

// import AppText from "../../app/components/app-components/AppText";
// import IconCard from "../../app/components/cards/iconCard/IconCard";

// import { ThemeColors } from "../../app/utils/themes/theme";
// import useTheme from "../../app/utils/hooks/useTheme";

// const { height: phoneHeigth, width: phoneWidth } = Dimensions.get("window");

// type NotificationsProps = {
//   success?: boolean;
//   failure?: boolean;
//   onPress?: () => void;
//   message?: string;
//   fees?: number;
//   plus?: boolean;
//   minus?: boolean;
//   visible?: boolean;
//   onClosePress?: () => void;
//   setVisible?: (visible: boolean) => void;
// };

// const Notifications: React.FC<NotificationsProps> = ({
//   success,
//   failure,
//   onPress = () => {},
//   message = " ",
//   fees = 0,
//   plus,
//   minus,
//   visible,
//   onClosePress,
//   setVisible,
// }) => {
//   const theme: ThemeColors = useTheme();

//   React.useEffect(() => {
//     setTimeout(() => {
//       setVisible && setVisible(false);
//     }, 5000);
//   }, [visible]);

//   return (
//     <Modal
//       testID="notification-modal-container"
//       isVisible={visible}
//       deviceWidth={phoneWidth}
//       deviceHeight={phoneHeigth}
//       style={styles.modalStyle}
//       avoidKeyboard={true}
//       coverScreen={false}
//       supportedOrientations={["portrait", "landscape"]}
//       customBackdrop={<></>}
//       hasBackdrop={false}
//       animationIn={"slideInDown"}
//       animationOut={"fadeOut"}
//       animationInTiming={500}
//       animationOutTiming={500}
//       // onBackButtonPress={onClosePress}
//       accessible={true}
//       onSwipeComplete={() => setVisible(false)}
//       swipeDirection={["left", "right"]}
//     >
//       <View
//         style={[
//           styles.container,
//           {
//             borderColor: success
//               ? theme.successColor
//               : failure
//               ? theme.dangerColor
//               : theme.screenBackgroundColor,
//             backgroundColor: theme.cardBackgroundColor,
//           },
//         ]}
//         testID="notification-content-container"
//       >
//         <View>
//           <View style={styles.rowContainer}>
//             <AppText
//               fontSize={28}
//               fontWeight={700}
//               testID="notification-operator-text"
//             >
//               {plus ? "+" : minus ? "-" : " "} {fees}
//             </AppText>
//             <AppText fontWeight={700} fontSize={16}>
//               {" DT"}
//             </AppText>
//           </View>
//           <AppText
//             fontSize={18}
//             style={styles.messageTextStyle}
//             testID="notification-message-text"
//           >
//             {message ?? " "}
//           </AppText>
//         </View>
//         <View>
//           <IconCard
//             testID="notification-close-icon"
//             iconName="close"
//             size={26}
//             color={theme.standardIconColor}
//             onPress={onPress}
//           />
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalStyle: {
//     margin: 0,
//     // top: 30,
//     marginTop: 90,
//     justifyContent: "flex-start",
//     // backgroundColor: "red",
//     maxHeight: 100,
//     paddingTop: 5,
//   },
//   container: {
//     // position: "absolute",
//     height: 88,
//     width: "90%",
//     padding: 15,
//     justifyContent: "space-between",
//     alignSelf: "center",
//     borderRadius: 12,
//     // zIndex: 100,
//     borderWidth: 2,
//     flexDirection: "row",
//   },
//   rowContainer: {
//     flexDirection: "row",
//   },
//   messageTextStyle: {
//     marginTop: 10,
//   },
// });

// export default Notifications;
