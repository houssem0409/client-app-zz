import React, { useState } from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";

import Icon from "react-native-vector-icons/Entypo";
import IconCircle from "react-native-vector-icons/AntDesign";
import IconMoney from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import { NavigationContext } from "@react-navigation/native";
import AppText from "../Buttons/AppText";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { useSelector } from "react-redux";
import { totalPriceInHeader } from "../../utils";
import socket from "../../utils/socket/socket";
import saveToSecureStorage from "../../utils/secure-storage/saveToSecureStorage";

const HomeHeader = ({ showTotal }: any) => {
  const { setSellingType, sellingType } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);
  const [status, setStatus] = React.useState<string>("");
  const [myToken, setMyToken] = useState<any>("");

  const getStatusAccount = async () => {
    const data: any = await getFromSecureStorage("accountStatus");

    return data;
  };
  const gettokenAccount = async () => {
    const data: any = await getFromSecureStorage("token");

    return data;
  };
  function convertToShortNumber(num) {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000).toFixed(1) + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000).toFixed(1) + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000).toFixed(1) + "b";
    } else {
      return num.toString();
    }
  }
  const getMyPhone = async () => {
    const data = await getFromSecureStorage("phoneNumber");
    return data;
  };
  React.useEffect(() => {
    socket.on("ClientUpdate", (data) => {
      if (data) {
        getMyPhone().then((res) => {
          if (res != null) {
            if (data?.phoneNumber == res) {
              saveToSecureStorage("accountStatus", data?.Status);
              setStatus(data?.Status);
            }
          }
        });
      }
    });
    getStatusAccount().then((res) => {
      if (res?.toUpperCase() == "VALID") {
        setStatus("Valid");
      } else if (res?.toUpperCase() == "BLOCKED") {
        setStatus("Blocked");
      } else {
        setStatus("");
      }
    });
    gettokenAccount().then((res) => {
      if (res != null) {
        setMyToken(res);
      } else {
        setMyToken("");
      }
    });
  }, []);
  const state = useSelector(
    (state: Storage) => state.entities.basketSlice.product
  );
  const stateStatus = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );
  const sold = useSelector((state: Storage) => state.entities.walletSlice.sold);
  console.log("====================================");
  console.log("stateStatus", stateStatus);
  console.log("====================================");
  return (
    <View style={{ width: "100%", height: "100%", alignSelf: "center" }}>
      <View style={styles.container}>
        <Pressable
          testID="open-drawer-test-id"
          onPress={() => navigation.openDrawer()}
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: "30%",
          }}
        >
          <Icon style={{ width: "100%" }} name="menu" size={28} color="black" />
        </Pressable>
        {showTotal && stateStatus.toUpperCase() == "VALID" ? (
          <View
            style={[
              sellingType == "delivery"
                ? { backgroundColor: themeColors.yellowGold }
                : { backgroundColor: themeColors.pickupBtn },
              styles.total,
            ]}
          >
            <Image
              style={{
                height: "80%",
                width: "30%",
                resizeMode: "contain",
              }}
              source={require("./../../assets/noun-pizza.png")}
            />
            <AppText fontSize={14} fontWeight={700} style={styles.totalText}>
              {totalPriceInHeader(state).substring(0, 6)} DT
            </AppText>
          </View>
        ) : stateStatus.toUpperCase() == "BLOCKED" ? (
          <View style={{ width: "45%" }}>
            <AppText color="red" fontSize={10}>
              Votre compte est bloquéee
            </AppText>
          </View>
        ) : (
          <></>
        )}
        {stateStatus.toUpperCase() == "VALID" ? (
          <View
            style={{ width: "33%", height: "100%", justifyContent: "center" , alignSelf : "flex-end"  }}
          >
            <Pressable
              testID="btn-wallet-test-id"
              style={styles.card}
              onPress={() => navigation.navigate("RootWallet")}
            >
              <View
                style={{
                  width: "30%",
                  height: "100%",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                  marginRight: 5,
                }}
              >
                <Image
                  style={{
                    height: "100%",
                    width: "100%",
                    resizeMode: "contain",
                  }}
                  source={require("./../../assets/noun-wallet-icon.png")}
                />
              </View>
              <View
                style={{
                  width: "50%",
                  alignItems: "flex-end",
                  justifyContent: "center",
                }}
              >
                <AppText
                  fontSize={13}
                  fontWeight={700}
                  style={styles.WalletTotalText}
                >
                  {sold == 0 ? "0.000 DT" : convertToShortNumber(sold)}
                </AppText>
              </View>
            </Pressable>
          </View>
        ) : stateStatus.toUpperCase() == "BLOCKED" ? (
          <View
            style={{
              width: "32%",
              height: "100%",
              justifyContent: "center",
            }}
          >
            <Pressable
              testID="btn-wallet-test-id"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                height: 33,
                width: "100%",
                alignSelf: "flex-start",
              }}
              onPress={() => navigation.navigate("RootWallet")}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "space-around",
                  flexDirection: "row",
                  backgroundColor: "#C8C8C8",
                  height: "70%",
                  width: "85%",
                  borderRadius: 10,
                  padding: 2,
                }}
              >
                <AppText
                  fontSize={10}
                  fontWeight={700}
                  style={styles.WalletTotalText}
                >
                  Appeler nous
                </AppText>
                <IconMoney
                  name="phone-square-alt"
                  style={{ borderRadius: 10 }}
                />
              </View>
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={styles.connect}
            onPress={() => navigation.navigate("Login")}
          >
            <Image
              style={{ height: "50%", width: "50%", resizeMode: "contain" }}
              source={require("./../../assets/connect.png")}
            />
            <AppText
              color={themeColors.cancelOrder}
              fontSize={12}
              fontWeight={700}
            >
              Connect
            </AppText>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "100%",
    width: "100%",
    padding: 5,
    marginTop: 10,
    alignSelf: "center",
  },
  total: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 33,
    width: "30%",
    borderRadius: 8,
  },
  card: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: 33,
    width: "90%",
    alignSelf: "flex-end",
  },
  connect: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    height: 33,
    width: "30%",
  },
  totalText: {
    fontSize: 14,
    lineHeight: 16,
    marginLeft: 3,
  },
  WalletTotalText: {
    lineHeight: 16,
  },
});
export default HomeHeader;
