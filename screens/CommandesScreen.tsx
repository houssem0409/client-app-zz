import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text } from "react-native";
import Icon from "react-native-vector-icons/AntDesign";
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
import Spinner from "react-native-loading-spinner-overlay/lib";
import ModalNotificationError from "../components/modals/ModalNotificationError";
import AnimatedLottieView from "lottie-react-native";

export const CommandesScreen = ({ navigation }: any): React.ReactElement => {
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const getAllNotAsseignedOrder = async (): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderNotAssignedByLimit(phone, 50, 1, token)
      .then((response) => {
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setOnTheWayOrders((onTheWayOrders) => response.content.orders);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
        setShowError(true);
        setErrorMessage(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getAllDeliveredOrder = async (): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderDeliveredByLimit(phone, 50, 1, token)
      .then((response) => {
        if (!response?.success) {
          setShowError(true);
          setErrorMessage(response?.message);
          setLoading(false);
          return;
        }
        if (response.success) {
          setHistoryOrders((historyOrders) => response.content.orders);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getAllNotAsseignedOrder();
    getAllDeliveredOrder();
  }, [isFocused]);

  return (
    <View testID="container-commandes-test-id" style={styles.container}>
      {showError ? (
        <ModalNotificationError
          title="error"
          message={errorMessage}
          setShowError={setShowError}
        />
      ) : null}
      <Pressable
        testID="commandes-screen-go-back-btn-test-id"
        style={{
          height: "8%",
          width: "100%",
          justifyContent: "flex-end",
          marginLeft: 10,
          marginTop: 20,
        }}
        onPress={() => navigation.goBack()}
      >
        <Icon name="left" size={20} color="black" />
      </Pressable>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <View testID="commandes-screen-on-the-way-head-test-id">
            <AppText
              fontSize={22}
              fontWeight={700}
              style={{ alignSelf: "center" }}
            >
              Commandes
            </AppText>
          </View>
          {loading ? (
            <AnimatedLottieView
              source={require("./../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={{ alignSelf: "center", width: "100%", height: "60%" , justifyContent : "center" }}
            />
          ) : (
            <View>
              <View style={styles.HistoriqueText}>
                <AppText fontSize={12} fontWeight={400}>
                  on the way
                </AppText>
              </View>

              {onTheWayOrders.length > 0 ? (
                <View testID="commandes-screen-on-the-way-component-test-id">
                  <ListCommandesOnTheWay data={onTheWayOrders} />
                </View>
              ) : (
                <View
                  style={{
                    height: 100,
                    width: "100%",
                    alignSelf: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ textAlign: "center" }}>No data found </Text>
                </View>
              )}

              <View
                testID="commandes-screen-historique-head-test-id"
                style={styles.HistoriqueText}
              >
                <AppText fontSize={12} fontWeight={400}>
                  Historique
                </AppText>
              </View>
              {historyOrders.length > 0 ? (
                <View testID="commandes-screen-historique-components-test-id">
                  <ListCommandesHistorique data={historyOrders} />
                </View>
              ) : (
                <View
                  style={{
                    height: 100,
                    width: "100%",
                    alignSelf: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ textAlign: "center" }}>No data found </Text>
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>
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
    alignSelf: "center",
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
