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
} from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
import IconStore from "react-native-vector-icons/FontAwesome5";

import DefaultPizza from "../PizzaCards/DefaultPizza";
import MapView from "react-native-maps";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { themeColors } from "../../utils/Theme/Colors";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";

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
}: any) => {
  const [value, onChangeText] = React.useState("Useless Multiline Placeholder");
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={[styles.container]}>
      <View style={{ flexDirection: "row", width: "100%" }}>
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
          style={{ width: "10%" }}
          onPress={() => setModelHiddenAddress(false)}
        >
          <Icon name="close" size={16} />
        </Pressable>
      </View>
      <ScrollView>
        <Pressable onPress={() => navigation.navigate('Home') }>
          <View style={styles.storeWrapper}>
            <View style={{ width: "20%", margin: 15 }}>
              <View style={styles.BigCircle}></View>
              <View style={styles.SmallCircle}></View>
              <View style={styles.StoreContainer}>
                <IconStore name="store" size={40} />
              </View>
            </View>
            <View style={{ justifyContent: "center" }}>
              <AppText fontSize={13} fontWeight={700}>
                Store Sahloul 4
              </AppText>
              <AppText fontSize={13} fontWeight={400}>
                Rue yesser aarafet 4000 - Sahloul4
              </AppText>
            </View>
          </View>
          <View
            style={{
              borderWidth: 0.8,
              borderStyle: "solid",
              borderColor: "#e2e2e2",
              backgroundColor: "black",
              borderRadius: 6,
              width: "90%",
              alignSelf: "center",
            }}
          ></View>
        </Pressable>
        <View>
          <View style={styles.storeWrapper}>
            <View style={{ width: "20%", margin: 15 }}>
              <View style={styles.BigCircle}></View>
              <View style={styles.SmallCircle}></View>
              <View style={styles.StoreContainer}>
                <IconStore name="store" size={40} />
              </View>
            </View>
            <View style={{ justifyContent: "center" }}>
              <AppText fontSize={13} fontWeight={700}>
                Store Sahloul 4
              </AppText>
              <AppText fontSize={13} fontWeight={400}>
                Rue yesser aarafet 4000 - Sahloul4
              </AppText>
            </View>
          </View>
          <View
            style={{
              borderWidth: 0.8,
              borderStyle: "solid",
              borderColor: "#e2e2e2",
              backgroundColor: "black",
              borderRadius: 6,
              width: "90%",
              alignSelf: "center",
            }}
          ></View>
        </View>
        <View>
          <View style={styles.storeWrapper}>
            <View style={{ width: "20%", margin: 15 }}>
              <View style={styles.BigCircle}></View>
              <View style={styles.SmallCircle}></View>
              <View style={styles.StoreContainer}>
                <IconStore name="store" size={40} />
              </View>
            </View>
            <View style={{ justifyContent: "center" }}>
              <AppText fontSize={13} fontWeight={700}>
                Store Sahloul 4
              </AppText>
              <AppText fontSize={13} fontWeight={400}>
                Rue yesser aarafet 4000 - Sahloul4
              </AppText>
            </View>
          </View>
          <View
            style={{
              borderWidth: 0.8,
              borderStyle: "solid",
              borderColor: "#e2e2e2",
              backgroundColor: "black",
              borderRadius: 6,
              width: "90%",
              alignSelf: "center",
            }}
          ></View>
        </View>
      </ScrollView>
    </View>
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
