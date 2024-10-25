import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import IconInvoice from "react-native-vector-icons/Entypo";

import AppText from "../Buttons/AppText";
import {
  progressPercent,
  verifyAssignedStatus,
  verifyConfirmedStatus,
  verifyPickedStatus,
  verifyReadyStatus,
} from "../../utils";
import { ProgressBar } from "react-native-paper";

import moment from "moment";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import Icon from "react-native-vector-icons/AntDesign";
import OneStepTrackImage from "./OneStepTrackImage";
import { useStore } from "react-redux";
import { Store } from "redux";
import { NavigationContext } from "@react-navigation/native";
import { themeColors } from "../../utils/Theme/Colors";
const Steps = [
  { title: "PLACEE", image: "OrderPlacedImageSmall" },
  { title: "ACCEPTEE", image: "OrderAcceptedImageSmall" },
  { title: "EN COURS", image: "OrderConfirmedImageSmall" },
  { title: "PRETE", image: "OrderReadyImageSmall" },
  { title: "EN ROUTE", image: "OrderPickedImageSmall" },
  { title: "DELIVERED", image: "OrderDeliveredImageSmall" },
];
interface CStatus {
  date: string;
  status: string;
}

const QuickAccessTrackDelivery = ({
  LastStatus,
  assigned,
  notAssigned,
  readyStatus,
  confirmedStatus,
  pickedUp,
  delivered,
  setShowModalInvoice,
  orderr,
  setDisplayIncommingOrder,
  doGetIncommingOrders,
}) => {
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;
  const trackOrder = () => {
    try {
      const order = { Order: orderr, Orderline: orderr.orderLine[0] };
      store.dispatch({
        type: "invoiceSlice/setInvoice",
        payload: { order },
      });
    } catch (error) {
      console.log("errorrrr ---------------", error);
    } finally {
      navigation.navigate(
        "Commandes",
        { screen: "TrackingScreen" },
        {
          params: { fromWhere: "Home" },
        }
      );
    }
  };
  return (
    <Pressable
      style={[
        LastStatus.status == OrderStatus.DELIVERED
          ? { backgroundColor: themeColors.btnGreen }
          : { backgroundColor: themeColors.secondaryColor },
        styles.quickAccessDeliveryWrapper,
      ]}
      onPress={() => trackOrder()}
    >
      <View style={styles.quickAccessWrapperHeader}>
        <AppText
          color={LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"}
          fontSize={10}
          fontWeight={700}
        >
          ORDER N° {orderr?.orderNumber}
        </AppText>
        <View style={{ flexDirection: "row" }}>
          <Pressable
            style={{ flexDirection: "row", marginRight: 10 }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} // Augmente la zone cliquable
            onPress={() => {
              setShowModalInvoice(true);
            }}
          >
            <View style={{ marginHorizontal: 5 }}>
              <IconInvoice
                color={
                  LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
                }
                name="text-document"
              />
            </View>
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={10}
              fontWeight={700}
            >
              Facture
            </AppText>
          </Pressable>
          <Pressable
            style={{}}
            onPress={() => {
              setDisplayIncommingOrder(false);
              doGetIncommingOrders();
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}

          >
            <Icon name="close" size={16} style={{ textAlign: "right" }}  />
          </Pressable>
        </View>
      </View>
      <View style={styles.quickAccessWrapperBody}>
        {Steps.map((step, index) => (
          <OneStepTrackImage key={index} LastStatus={LastStatus} step={step} />
        ))}
      </View>

      <View>
        <View style={styles.quickAccessWrapperFooter}>
          <ProgressBar
            progress={
              progressPercent(LastStatus) != null
                ? progressPercent(LastStatus)
                : 0
            }
            color={
              LastStatus.status == OrderStatus.DELIVERED ? "#20F3C1" : themeColors.btnGreen
            }
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 10,
          }}
        >
          {notAssigned?.status != "" ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                "HH:mm"
              ) == "Invalid date"
                ? "-- : --"
                : moment(notAssigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  )}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
          {verifyAssignedStatus(assigned, LastStatus) ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm") ==
              "Invalid date"
                ? "-- : --"
                : moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm")}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
          {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(confirmedStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                "HH:mm"
              ) == "Invalid date"
                ? "-- : --"
                : moment(confirmedStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  )}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
          {verifyReadyStatus(readyStatus, LastStatus) ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                "HH:mm"
              ) == "Invalid date"
                ? "-- : --"
                : moment(readyStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  )}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
          {verifyPickedStatus(pickedUp, LastStatus) ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm") ==
              "Invalid date"
                ? "-- : --"
                : moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm")}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
          {Boolean(delivered) && LastStatus?.status == OrderStatus.DELIVERED ? (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm") ==
              "Invalid date"
                ? "-- : --"
                : moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  )}
            </AppText>
          ) : (
            <AppText
              color={
                LastStatus.status == OrderStatus.DELIVERED ? "#fff" : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
        </View>
      </View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  quickAccessDeliveryWrapper: {
    height: "70%",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
  },
  quickAccessWrapperHeader: {
    padding: 5,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
  },
  quickAccessWrapperBody: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  quickAccessWrapperFooter: {
    width: "90%",
    alignSelf: "center",
    marginTop: 5,
    borderRadius: 5,
  },
});

export default QuickAccessTrackDelivery;
