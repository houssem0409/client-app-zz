import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import AppText from "../components/Buttons/AppText";
import ListCommandesHistorique from "../components/ListCommandesHistorique";
import ListCommandesOnTheWay from "../components/ListCommandesOnTheWay";
import {
  getOrderDeliveredByLimit,
  getOrderNotAssignedByLimit,
} from "../services/Order.service";
import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
import { useIsFocused } from "@react-navigation/native";
import AnimatedLottieView from "lottie-react-native";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import TrackHeader from "../components/headers/TrackHeader";
import { useSelector } from "react-redux";

export const CommandesScreen = (): React.ReactElement => {
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [orderTypeView, setOrderTypeView] = useState("onTheWay");
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const getAllNotAsseignedOrder = async (): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderNotAssignedByLimit(phone, 50, 1, token)
      .then((response) => {
        if (response.status == 500) {
          setNetworkError(true);
          setScreenRedirection("Commandes");
        }
        if (!response?.success) {
          setLoading(false);
          return;
        }
        if (response.success) {
          setOnTheWayOrders(response.content.orders);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getAllDeliveredOrder = async (): Promise<void> => {
    setHistoryLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderDeliveredByLimit(phone, 50, 1, token)
      .then((response) => {
        if (!response?.success) {
          setNetworkError(true);
          setHistoryLoading(false);
          return;
        }
        if (response.success) {
          setHistoryOrders(response.content.orders);
          setHistoryLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setHistoryLoading(false);
      });
  };

  const stateAccount = useSelector(
    (state: Storage) => state.entities.accountStatusSlice.status
  );

  useEffect(() => {
    if (Boolean(stateAccount)) {
      getAllNotAsseignedOrder();
      getAllDeliveredOrder();
    }
  }, [isFocused]);

  return (
    <View style={{ backgroundColor: "white", flex: 1 }}>
      <View testID="container-commandes-test-id" style={styles.container}>
        <View style={{ height: "10%" }}>
          <TrackHeader title="Commandes" />
        </View>
        <View style={{ flexDirection: "row", marginVertical: 10 }}>
          <Pressable
            style={[
              orderTypeView == "onTheWay"
                ? {
                    borderWidth: 2,
                    borderColor: "#159B7B",
                    backgroundColor: "#EEFFFB",
                  }
                : {
                    backgroundColor: "#F7F7F7",
                    borderColor: "#159B7B00",
                    borderWidth: 2,
                  },
              {
                paddingVertical: 5,
                marginHorizontal: 10,
                paddingHorizontal: 10,
                borderRadius: 24,
              },
            ]}
            onPress={() => setOrderTypeView("onTheWay")}
          >
            <AppText>En route</AppText>
          </Pressable>
          <Pressable
            style={[
              orderTypeView == "history"
                ? {
                    borderWidth: 2,
                    borderColor: "#159B7B",
                    backgroundColor: "#EEFFFB",
                  }
                : {
                    backgroundColor: "#F7F7F7",
                    borderColor: "#159B7B00",
                    borderWidth: 2,
                  },
              {
                paddingVertical: 5,
                marginHorizontal: 10,
                paddingHorizontal: 10,
                borderRadius: 24,
              },
            ]}
            onPress={() => setOrderTypeView("history")}
          >
            <AppText>Historique</AppText>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={{
              height: "100%",
              width: "100%",
            }}
          >
            {orderTypeView == "onTheWay" ? (
              <View>
                {loading ? (
                  <View>
                    <AnimatedLottieView
                      source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                      autoPlay
                      loop
                      style={{
                        alignSelf: "center",
                        width: "50%",
                        height: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  </View>
                ) : (
                  <ListCommandesOnTheWay data={onTheWayOrders} />
                )}
              </View>
            ) : (
              <View>
                {historyLoading ? (
                  <View>
                    <AnimatedLottieView
                      source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                      autoPlay
                      loop
                      style={{
                        alignSelf: "center",
                        width: "50%",
                        height: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    />
                  </View>
                ) : (
                  <ListCommandesHistorique data={historyOrders} />
                )}
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },
  HistoriqueText: {
    fontSize: 12,
    fontWeight: "400",
    alignSelf: "flex-start",
    paddingLeft: 15,
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
