import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import IconInvoice from "react-native-vector-icons/Entypo";
import OrderPlacedImageSmall from "../../assets/OrderPlacedImageSmall.svg";
import OrderConfirmedImageSmall from "../../assets/OrderConfirmedImageSmall.svg";
import OrderReadyImageSmall from "../../assets/OrderReadyImageSmall.svg";
import OrderDeliveredImageSmall from "../../assets/OrderDeliveredImageSmall.svg";
import AppText from "../Buttons/AppText";
import {
  progressPercent,
  progressPercentPickup,
  verifyConfirmedStatus,
  verifyReadyStatus,
} from "../../utils";
import { ProgressBar } from "react-native-paper";

import moment from "moment";
import { OrderStatus } from "../../utils/interfaces/OrdersStatus";
import { toUpper } from "lodash";
import Icon from "react-native-vector-icons/AntDesign";
interface CStatus {
  date: string;
  status: string;
}

const QuickAccessTrackPickup = ({
  LastStatus,
  notAssigned,
  readyStatus,
  confirmedStatus,
  setShowModalInvoice,
  order,
  setDisplayIncommingOrder,
  doGetIncommingOrders,
  taken,
}) => {
  return (
    <View
      style={[
        toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
          ? { backgroundColor: "#159B7B" }
          : { backgroundColor: "#FEBF3F" },
        {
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
      ]}
    >
      <View
        style={{
          padding: 5,
          paddingTop: 15,
          flexDirection: "row",
          justifyContent: "space-between",
          paddingHorizontal: 35,
          borderTopRightRadius: 8,
          borderTopLeftRadius: 8,
        }}
      >
        <AppText
          color={
            toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
              ? "#fff"
              : "#000"
          }
          fontSize={10}
          fontWeight={700}
        >
          ORDER N° {order?.orderNumber}
        </AppText>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-end",
            width: "75%",
          }}
        >
          <Pressable
            style={{ flexDirection: "row" }}
            onPress={() => {
              setShowModalInvoice((showModalInvoice) => true);
            }}
          >
            <View style={{ marginHorizontal: 5 }}>
              <IconInvoice
                color={
                  toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                    ? "#fff"
                    : "#000"
                }
                name="text-document"
              />
            </View>
            <AppText
              color={
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
              }
              fontSize={10}
              fontWeight={700}
            >
              Facture
            </AppText>
          </Pressable>
          <Pressable
            style={{ marginLeft: 10 }}
            onPress={() => {
              setDisplayIncommingOrder(false);
              doGetIncommingOrders();
            }}
          >
            <Icon name="close" size={16} style={{ textAlign: "right" }} />
          </Pressable>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          marginTop: 10,
        }}
      >
        <View style={{ justifyContent: "flex-end" }}>
          <OrderPlacedImageSmall />

          <AppText
            color={
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? "#fff"
                : "#000"
            }
            style={{ marginTop: 5 }}
            fontSize={7}
            fontWeight={700}
          >
            PLACEE
          </AppText>
        </View>

        <View style={{ justifyContent: "flex-end" }}>
          <OrderConfirmedImageSmall
            style={[
              verifyConfirmedStatus(confirmedStatus, LastStatus)
                ? { opacity: 1 }
                : { opacity: 0.4 },
            ]}
          />

          <AppText
            color={
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? "#fff"
                : "#000"
            }
            style={{ marginTop: 5 }}
            fontSize={7}
            fontWeight={700}
          >
            EN COURS
          </AppText>
        </View>
        <View style={{ justifyContent: "flex-end" }}>
          <OrderReadyImageSmall
            style={[
              verifyReadyStatus(readyStatus, LastStatus)
                ? { opacity: 1 }
                : { opacity: 0.4 },
            ]}
          />

          <AppText
            color={
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? "#fff"
                : "#000"
            }
            style={{ marginTop: 5 }}
            fontSize={7}
            fontWeight={700}
          >
            PRETE
          </AppText>
        </View>

        <View style={{ justifyContent: "flex-end" }}>
          <OrderDeliveredImageSmall
            style={[
              Boolean(taken) &&
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? { opacity: 1 }
                : { opacity: 0.4 },
            ]}
          />
          <AppText
            color={
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? "#fff"
                : "#000"
            }
            style={{ marginTop: 5 }}
            fontSize={7}
            fontWeight={700}
          >
            IMPORTER
          </AppText>
        </View>
      </View>

      <View>
        <View
          style={{
            width: "90%",
            alignSelf: "center",
            marginTop: 5,
            borderRadius: 5,
          }}
        >
          <ProgressBar
            progress={
              progressPercentPickup(LastStatus) != null
                ? progressPercent(LastStatus)
                : 0
            }
            color={
              toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                ? "#20F3C1"
                : "#159B7B"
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
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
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
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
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
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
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
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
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
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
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

          {Boolean(taken) &&
          toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN) ? (
            <AppText
              color={
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              {moment(taken?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm") ==
              "Invalid date"
                ? "-- : --"
                : moment(taken?.date, "DD/MM/YYYY HH:mm:ss").format("HH:mm")}
            </AppText>
          ) : (
            <AppText
              color={
                toUpper(LastStatus?.status) == toUpper(OrderStatus.TAKEN)
                  ? "#fff"
                  : "#000"
              }
              fontSize={8}
              fontWeight={700}
            >
              --:--
            </AppText>
          )}
        </View>
      </View>
    </View>
  );
};

export default QuickAccessTrackPickup;
