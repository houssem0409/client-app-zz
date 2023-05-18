import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, Text, Modal, Image } from "react-native";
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
import PanierHeader from "../components/headers/PanierHeader";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import ModalNotificationHors from "../components/modals/ModalNotificationHors";
import TrackHeader from "../components/headers/TrackHeader";

export const CommandesScreen = ({ navigation }: any): React.ReactElement => {
  const isFocused = useIsFocused();
  const [onTheWayOrders, setOnTheWayOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [historyLoading, setHistoryLoading] = useState(false);
  const { sellingType, networkError, setNetworkError , setScreenRedirection , screenRedirection } = React.useContext(
    TodoContext
  ) as TodoContextType;
  const getAllNotAsseignedOrder = async (): Promise<void> => {
    setLoading(true);
    const phone = await getFromSecureStorage("phoneNumber");
    const token = await getFromSecureStorage("token");

    getOrderNotAssignedByLimit(phone, 50, 1, token)
      .then((response) => {
        if(response.status == 500){
          setNetworkError(true)
          setScreenRedirection('Commandes')
        }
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
          setShowError(true);
          setErrorMessage(response?.message);
          setHistoryLoading(false);
          return;
        }
        if (response.success) {
          setHistoryOrders((historyOrders) => response.content.orders);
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

  useEffect(() => {
    getAllNotAsseignedOrder();
    getAllDeliveredOrder();
  }, [isFocused]);

  return (
    <View style={{ backgroundColor: "white", flex: 1 }}>
      <View testID="container-commandes-test-id" style={styles.container}>
        {showError ? (
          <ModalNotificationError
            title="error"
            message={errorMessage}
            setShowError={setShowError}
          />
        ) : null}
        <View style={{ height: "10%" }}>
          <TrackHeader title="Commandes" />
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          {historyLoading || loading ? (
            <AnimatedLottieView
              source={require("./../assets/lottie-animations/LoadingAnimation.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "100%",
                height: "60%",
                justifyContent: "center",
              }}
            />
          ) : (
            <View
              style={{
                height: "100%",
                width: "100%",
              }}
            >
              <View>
                {onTheWayOrders.length > 0 ? (
                  <View style={styles.HistoriqueText}>
                    <AppText fontSize={16} fontWeight={400} style={{textAlign : "left"}}>
                      En route
                    </AppText>
                  </View>
                ) : (
                  <></>
                )}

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
                  ></View>
                )}

                <View
                  testID="commandes-screen-historique-head-test-id"
                  style={styles.HistoriqueText}
                >
                 <AppText fontSize={16} fontWeight={400} style={{textAlign : "left"}}>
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
                    <Image
                      style={{
                        height: "60%",
                        width: "100%",
                        resizeMode: "contain",
                      }}
                      source={require("./../assets/EmptyList.png")}
                    />
                    <AppText
                      fontSize={14}
                      fontWeight={500}
                      style={{ textAlign: "center" }}
                    >
                      Aucune commande en historique{" "}
                    </AppText>
                  </View>
                )}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
      {/* <View testID="Pizza-order-screen-modal-switch-test-id">
        <Modal
          visible={networkError}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <ModalNotificationHors
            title="Réseau"
            message="s'il vous plait , vérifiez votre connexion à internet ou réessayez."
            setShowModal={setNetworkError}
          />
        </Modal>
      </View> */}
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
    paddingLeft : 15
  },
  spinnerTextStyle: {
    color: "#FFF",
  },
});
