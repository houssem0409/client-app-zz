import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";

import { themeColors } from "../../utils/Theme/Colors";

import IconPencil from "react-native-vector-icons/Feather";

import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import AppText from "../Buttons/AppText";
import { NavigationContext } from "@react-navigation/native";
import AppSwitch from "../Buttons/AppSwitchButton";
import { isAuthenticated } from "../../utils";
import { getProfileInfo } from "../../services/User.service";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";

const HomeHead = ({ setModelHiddenAddress }: any) => {
  const navigation: any = React.useContext(NavigationContext);
  const [profileInfo, setProfileInfo] = useState({
    FullName: "",
    phoneNumber: "",
    Email: "",
    adresses: [],
  });
  const [selectedAddress, setSelectedAddress] = useState<any>([]);

  const { setSellingType, sellingType, toggleValue, setToggleValue } =
    React.useContext(TodoContext) as TodoContextType;
  const delivery = "Delivery";
  const pickup = "Pickup";

  const doGetProfileInfo = async () => {
    const phone = await getFromSecureStorage("phoneNumber");

    getProfileInfo(phone)
      .then((response) => {
        if (response.success) {
          setProfileInfo(response.content.client);
          setSelectedAddress(
            response.content.client.adresses?.find(
              (addrs) => addrs.isSelected == true
            )
          );
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  const store = useSelector((state: Storage) => state.entities.storeSlice.store);
  useEffect(() => {
    if (isAuthenticated) {
      doGetProfileInfo().then(() => {});

      setSelectedAddress(
        profileInfo.adresses.find((addr) => addr.isSelected == true)
      );
    }
  }, []);

  function isObjEmpty (obj) {
    return Object.keys(obj).length === 0;
}

  return (
    <View
      testID="toggleWrapper-test-id"
      style={[
        sellingType == "delivery"
          ? { backgroundColor: themeColors.quaternary }
          : { backgroundColor: themeColors.headerPickupModeColor },
        styles.container,
      ]}
    >
      <View
        testID="btn-switch-wrapper-test-id"
        style={{ justifyContent: "center" }}
      >
        <AppSwitch
          onPress={() => {
            setToggleValue((current) => !toggleValue);
            if (!toggleValue) {
              navigation.navigate("PizzaStore");
              setSellingType("pickup");
            } else {
              navigation.navigate("Home");
              setSellingType("delivery");
            }
          }}
          state={toggleValue}
        />
      </View>
      <View style={styles.addressView}>
        <View style={styles.verticaleLine}></View>
        <View style={styles.textView}>
          <AppText fontSize={10} fontWeight={700} style={styles.title}>
            {sellingType == "delivery" ? delivery : pickup}
          </AppText>
          {sellingType == "delivery" ? 

            isAuthenticated ? (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                {selectedAddress?.name}
              </AppText>
            ) : (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                Veillez autoriser la localisation ou entrez l'addresse de
                livraison
              </AppText>
            )
          : 
            !isObjEmpty(store) ? (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                {store?.name} {' '}
                {store?.adresses?.name}
              </AppText>
            ) : (
              <AppText fontSize={10} fontWeight={400} style={styles.paragraphe}>
                Veillez selectionnez un store !
              </AppText>
            )
          }
        </View>
      </View>
      <View style={styles.editView}>
        <Pressable
          testID="edit-btn-test-id"
          style={styles.pencilView}
          onPress={() => setModelHiddenAddress(true)}
        >
          <IconPencil name="edit-3" size={22} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    height: "100%",
    width: "100%",
    justifyContent: "space-around",
  },
  wrapperView: {
    backgroundColor: "#EEEEEE",
    display: "flex",
    flexDirection: "row",
    width: 84,
    justifyContent: "space-between",
    alignSelf: "center",
    borderRadius: 50,
  },
  addressView: {
    height: "80%",
    width: "45%",
    display: "flex",
    flexDirection: "row",
    alignSelf: "center",
  },
  editView: {
    display: "flex",
    flexDirection: "row",
    width: "20%",
    justifyContent: "space-evenly",
  },

  pizzaView: {
    height: 40,
    width: 40,
    justifyContent: "center",
    borderRadius: 50,
    display: "flex",
    alignSelf: "flex-start",
    padding: 3,
  },

  verticaleLine: {
    height: "100%",
    width: 1,
    backgroundColor: "#909090",
  },
  title: {
    fontSize: 10,
    fontWeight: "700",
    lineHeight: 16,
    fontStyle: "normal",
    color: "black",
  },
  paragraphe: {
    fontSize: 10,
    fontWeight: "400",
  },
  textView: {
    justifyContent: "center",
    alignSelf: "center",
    marginLeft: 10,
  },
  pencilView: {
    alignSelf: "center",
  },
});
export default HomeHead;
