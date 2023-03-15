import { NavigationContext } from "@react-navigation/native";
import React from "react";
import { Pressable, View , StyleSheet } from "react-native"
import AppText from "../Buttons/AppText";
import { useStore } from "react-redux";

import { Store } from "redux";

import IconStore from "react-native-vector-icons/FontAwesome5";
interface CStore {
  store :{
    id: string,
    phoneNumber: string,
    name: string,
    adresses: {
      name: string,
      latitude: number,
      longtitude: number
    }
  }
}
const CardStore = ({currentStore} : any) => {
    const navigation: any = React.useContext(NavigationContext);

    const store = useStore() as Store;

    const doChooseStore = () => {
      try {
        store.dispatch({
          type: "storeSlice/setStore",
          payload: { currentStore: currentStore },
        });
        navigation.navigate('Home')
      } catch (error) {
        console.log("errorrrr ------------------------------------", error);
      }
    }

    return(
        <Pressable testID="store-Card-test-id" onPress={() => doChooseStore()}>
        <View style={styles.storeWrapper}>
          <View style={{ width: "20%", margin: 15 }}>
            <View style={styles.BigCircle}></View>
            <View style={styles.SmallCircle}></View>
            <View style={styles.StoreContainer}>
              <IconStore name="store" size={40} />
            </View>
          </View>
          <View style={{ justifyContent: "center" }}>
            <AppText testID="store-name-test-id" fontSize={13} fontWeight={700}>
              {currentStore?.store?.name}
            </AppText>
            <AppText testID="store-address-test-id" fontSize={13} fontWeight={400}>
              {currentStore?.store?.adresses.name}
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
    )
}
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
  export default CardStore;