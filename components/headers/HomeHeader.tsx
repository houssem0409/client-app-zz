import React, { useState } from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";

import Icon from "react-native-vector-icons/Feather";
import IconWallet from "react-native-vector-icons/Entypo";

import IconPhone from "react-native-vector-icons/FontAwesome";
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
import { WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import App from "../../App";
interface props {
  showTotal: boolean;
}
const HomeHeader = ({ showTotal }: props) => {
  const { setSellingType, sellingType } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const navigation: any = React.useContext(NavigationContext);
  const [status, setStatus] = React.useState<string>("");
  const [myToken, setMyToken] = useState<string>("");

  const getStatusAccount = async () => {
    const data: string | null = await getFromSecureStorage("accountStatus");

    return data;
  };
  const gettokenAccount = async () => {
    const data: string | null = await getFromSecureStorage("token");

    return data;
  };
  function convertToShortNumber(num: number): string {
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
  const getMyPhone = async (): Promise<string | null> => {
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
    getStatusAccount().then((res: string | null) => {
      if (res?.toUpperCase() == "VALID") {
        setStatus("Valid");
      } else if (res?.toUpperCase() == "BLOCKED") {
        setStatus("Blocked");
      } else {
        setStatus("");
      }
    });
    gettokenAccount().then((res: string | null) => {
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

  return (
    <View
      style={[
        sellingType == "delivery"
          ? { backgroundColor: themeColors.quaternary }
          : { backgroundColor: themeColors.headerPickupModeColor },
        {
          width: "100%",
          height: "100%",
          alignSelf: "center",
          justifyContent: "center",
        },
      ]}
    >
      <View style={styles.container}>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <Pressable
            testID="open-drawer-test-id"
            onPress={() => navigation.openDrawer()}
            style={{
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              backgroundColor: "white",
              borderRadius: 80,
              marginLeft: 10,
            }}
          >
            <Icon
              style={{ alignSelf: "center" }}
              name="menu"
              size={20}
              color="black"
            />
          </Pressable>
          {stateStatus.toUpperCase() == "BLOCKED" && (
            <View
              style={{ height: 40, justifyContent: "center", marginLeft: 5 }}
            >
              <AppText
                fontSize={12}
                fontWeight={700}
                color="#CC4242"
                style={{ lineHeight: 18, textAlign: "left" }}
              >
                Compte est bloquée
              </AppText>
            </View>
          )}
        </View>

        {stateStatus.toUpperCase() == "VALID" ? (
          <View
            style={{
              width: "33%",
              height: "100%",
              justifyContent: "center",
              alignSelf: "flex-end",
            }}
          >
            <Pressable
              testID="btn-wallet-test-id"
              style={styles.card}
              onPress={() => navigation.navigate("RootWallet")}
            >
              <View
                style={{
                  alignItems: "flex-end",
                  justifyContent: "flex-start",
                  flexDirection: "row",
                }}
              >
                <AppText
                  fontSize={16}
                  fontWeight={400}
                  style={styles.WalletTotalText}
                >
                  {sold == 0 ? (
                    <AppText fontSize={16} fontWeight={600}>
                      15,
                      <AppText fontSize={12} fontWeight={500}>
                        340
                      </AppText>
                    </AppText>
                  ) : (
                    <AppText fontSize={16} fontWeight={600}>
                      {convertToShortNumber(sold).split(".")[0]}
                      <AppText  fontSize={12} fontWeight={500}>,{convertToShortNumber(sold).split(".")[1]} </AppText>
                    </AppText>
                    // convertToShortNumber(sold)
                  )}
                </AppText>
                <AppText
                  fontSize={8}
                  style={{
                    justifyContent: "flex-start",
                    alignSelf: "flex-start",
                  }}
                >
                  DT
                </AppText>
              </View>
              <View
                style={{
                  width: "30%",
                  height: "100%",
                  alignItems: "flex-end",
                  justifyContent: "center",
                }}
              >
                <IconWallet name="wallet" size={24} />
                {/* <Image
                  style={{
                    height: "100%",
                    width: "100%",
                    resizeMode: "contain",
                  }}
                  source={require("./../../assets/noun-wallet-icon.png")}
                /> */}
              </View>
            </Pressable>
          </View>
        ) : stateStatus.toUpperCase() == "BLOCKED" ? (
          <View
            style={{
              width: "40%",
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
                height: 44,
                width: "100%",
                alignSelf: "center",
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "space-around",
                  flexDirection: "row",
                  backgroundColor: "white",
                  height: "70%",
                  width: "100%",
                  borderRadius: 10,
                  padding: 5,
                }}
              >
                <AppText
                  fontSize={14}
                  fontWeight={700}
                  style={styles.contactus}
                >
                  Contactez-nous
                </AppText>
                <IconPhone
                  name="phone"
                  size={18}
                  color="#159B7B"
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
            <AppText
              color={themeColors.cancelOrder}
              fontSize={12}
              fontWeight={700}
            >
              Connecter
            </AppText>
            <Image
              style={{ height: "50%", width: "50%", resizeMode: "contain" }}
              source={require("./../../assets/connect.png")}
            />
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
    height: 36,
    alignSelf: "flex-end",
    backgroundColor: "white",
    justifyContent: "center",
    borderRadius: 80,
    marginRight: 10,
    paddingHorizontal: 12,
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
    lineHeight: 24,
    alignSelf: "center",
  },
  contactus: {
    lineHeight: 21,
    alignSelf: "center",
  },
});
export default HomeHeader;
