import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Pressable,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/AntDesign";

import { themeColors } from "../../utils/Theme/Colors";
import { ScrollView } from "react-native-gesture-handler";
import { NavigationContext } from "@react-navigation/native";
import { ListStore } from "../../utils/mock/IngrediantFakeData";
import { Store } from "../../utils/mock/PizzaClientDataList";
import CardStore from "../card/CardStore";
const UselessTextInput = (props: any) => {
  return (
    <TextInput
      {...props} // Inherit any props passed to it; e.g., multiline, numberOfLines below
      editable
      maxLength={40}
    />
  );
};
const ModalStore = ({
  setModelHiddenAddress,
  modelHiddenAddress,
  state,
  setState,
  setPrepare,
  modelHiddenMapStore,
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View
      style={{
        height: "50%",
        alignSelf: "flex-end",
        width: "100%",
        backgroundColor: "yellow",
      }}
    >
      <View style={{ height: "100%"   }}>
        <View testID="ModalbackgroundTouch" style={{ height: "100%" }}>
          <ScrollView showsVerticalScrollIndicator={false} scrollIndicatorInsets={{ right: 1 }}>
            <View style={[styles.container]}>
              <View
                testID="btn-close-container-test-id"
                style={{ flexDirection: "row", width: "100%" }}
              >
                <View
                  style={{
                    width: "90%",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingLeft: 40,
                  }}
                >
                  <View
                    style={{
                      borderWidth: 2,
                      borderStyle: "solid",
                      borderColor: themeColors.primaryColor,
                      backgroundColor: themeColors.primaryColor,
                      borderRadius: 6,
                      width: "20%",
                      alignSelf: "center",
                    }}
                  ></View>
                </View>
                <Pressable
                  testID="btn-close-test-id"
                  style={{ width: "10%" }}
                  onPress={() => setModelHiddenAddress(false)}
                >
                  <Icon name="close" size={16} />
                </Pressable>
              </View>
              <ScrollView>
                {ListStore?.map((currentStore: Store, index: any) => (
                  <View testID="Stores-container-test-id" key={index}>
                    <CardStore currentStore={currentStore} />
                  </View>
                ))}
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
    // <Modal
    //   visible={modelHiddenMapStore}
    //   transparent={true}
    //   animationType="fade"
    //   testID="ModalPicker"
    // >
    //   <View style={{ height: "100%" }}>
    //     <View testID="ModalbackgroundTouch" style={{ height: "100%" }}>
    //       <ScrollView showsVerticalScrollIndicator={false} scrollIndicatorInsets={{ right: 1 }}>
    //         <View style={[styles.container]}>
    //           <View
    //             testID="btn-close-container-test-id"
    //             style={{ flexDirection: "row", width: "100%" }}
    //           >
    //             <View
    //               style={{
    //                 width: "90%",
    //                 alignItems: "center",
    //                 justifyContent: "center",
    //                 paddingLeft: 40,
    //               }}
    //             >
    //               <View
    //                 style={{
    //                   borderWidth: 2,
    //                   borderStyle: "solid",
    //                   borderColor: themeColors.primaryColor,
    //                   backgroundColor: themeColors.primaryColor,
    //                   borderRadius: 6,
    //                   width: "20%",
    //                   alignSelf: "center",
    //                 }}
    //               ></View>
    //             </View>
    //             <Pressable
    //               testID="btn-close-test-id"
    //               style={{ width: "10%" }}
    //               onPress={() => setModelHiddenAddress(false)}
    //             >
    //               <Icon name="close" size={16} />
    //             </Pressable>
    //           </View>
    //           <ScrollView>
    //             {ListStore?.map((currentStore: Store, index: any) => (
    //               <View testID="Stores-container-test-id" key={index}>
    //                 <CardStore currentStore={currentStore} />
    //               </View>
    //             ))}
    //           </ScrollView>
    //         </View>
    //       </ScrollView>
    //     </View>
    //   </View>
    // </Modal>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: 620,
    width: "95%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: 450,
    borderTopEndRadius: 35,
    borderTopStartRadius: 35,
    borderStyle: "solid",
    padding: 10,
    backgroundColor: "white",
    borderColor: "black",
    borderWidth: 2,
  },
  storeWrapper: {
    height: 100,
    width: "100%",
    flexDirection: "row",
  },
  BigCircle: {
    height: 48,
    width: 48,
    backgroundColor: "#F6E0E0",
    borderRadius: 28,
    zIndex: 1,
  },
  SmallCircle: {
    height: 29,
    width: 29,
    backgroundColor: "#F6E0E0",
    borderRadius: 18,
    marginLeft: 35,
    position: "absolute",
    marginTop: 30,
    zIndex: 2,
  },
  StoreContainer: {
    height: 45,
    width: 45,
    position: "absolute",
    marginLeft: 20,
    marginTop: 10,
    zIndex: 3,
  },
});
export default ModalStore;
