import React, { useContext, useEffect, useState } from "react";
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
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import AnimatedLottieView from "lottie-react-native";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import TrackHeader from "../components/headers/TrackHeader";
import { useSelector } from "react-redux";
import { themeColors } from "../utils/Theme/Colors";
import useAppStateListener from "../utils/useAppStateListener";

export const CommandesScreen = (): React.ReactElement => {
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [orderTypeView, setOrderTypeView] = useState("onTheWay");
  const [onTheWayPage, setOnTheWayPage] = useState(1);
  const [onTheWayLimit, setOnTheWayLimit] = useState(6);
  const [totalPageOnTheWay, setTotalPageOnTheWay] = useState(1);
  const [historyPage, setHistoryPage] = useState(1);
  const [historyLimit, setHistoryLimit] = useState(6);
  const [totalPageHistory, setTotalPageHistory] = useState(1);
  const { setNetworkError, setScreenRedirection } = React.useContext(
    AppContext
  ) as AppContextType;
  const getAllNotAsseignedOrder = async (
    limit: any,
    page: any
  ): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderNotAssignedByLimit(phone, limit, page, token)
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
          setTotalPageOnTheWay(response.content.totalPages);
          setOnTheWayOrders([...onTheWayOrders, ...response.content.orders]);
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

  const loadMoreOnTheWay = () => {
    setOnTheWayPage(onTheWayPage + 1);

    getAllNotAsseignedOrder(onTheWayLimit, onTheWayPage + 1);
  };

  const navigation: any = React.useContext(NavigationContext);

  const getAllDeliveredOrder = async (limit: any, page: any): Promise<void> => {
    setHistoryLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderDeliveredByLimit(phone, limit, page, token)
      .then((response) => {
        if (!response?.success) {
          setNetworkError(true);
          setHistoryLoading(false);
          return;
        }
        if (response.success) {
          setTotalPageHistory(response?.content?.totalPages);

          setHistoryOrders([...historyOrders, ...response?.content?.orders]);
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
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );

  useEffect(() => {
    if (isFocused) {
      if (Boolean(stateAccount)) {
        getAllNotAsseignedOrder(6, 1);
        getAllDeliveredOrder(6, 1);
      }
    }
    return () => {
      setOnTheWayLimit(6);
      setOnTheWayPage(1);
      setHistoryLimit(6);
      setHistoryPage(1);
      setOnTheWayOrders([]);
      setHistoryOrders([]);
    };
  }, [isFocused]);

  const loadMoreHistory = () => {
    setHistoryPage(historyPage + 1);

    getAllDeliveredOrder(historyLimit, historyPage + 1);
  };

  const handleScrollEnd = () => {
    if (orderTypeView == "onTheWay") {
      if (totalPageOnTheWay === onTheWayPage) {
        return;
      }
      loadMoreOnTheWay();
    } else {
      if (totalPageHistory === historyPage) {
        return;
      }
      loadMoreHistory();
    }
  };

  return (
    <View style={styles.heightContainer}>
      <View testID="container-commandes-test-id" style={styles.container}>
        <View style={{ height: "10%" }}>
          <TrackHeader title="Commandes" />
        </View>
        <View style={styles.header}>
          <Pressable
            style={[
              orderTypeView == "onTheWay"
                ? {
                    borderWidth: 2,
                    borderColor: themeColors.btnGreen,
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
                    borderColor: themeColors.btnGreen,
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

        <ScrollView
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
        >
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
                      style={styles.animationStyle}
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
                      style={styles.animationStyle}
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
  heightContainer: {
    backgroundColor: "white",
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
    width: "100%",
  },
  header: {
    flexDirection: "row",
    marginVertical: 10,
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
  animationStyle: {
    alignSelf: "center",
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "25%",
    height: 200,
  },
});
