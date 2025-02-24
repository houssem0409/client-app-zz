import moment from "moment";
import { Image, Text, View, StyleSheet } from "react-native";
import DashedLine from "react-native-dashed-line";
import SVGImgPlaced from "./../../assets/PlacedImage.svg";
import SVGImgAccepted from "./../../assets/AcceptedImage.svg";
import SVGImgConfirmed from "./../../assets/ConfirmedImage.svg";
import SVGImgReady from "./../../assets/ReadyImage.svg";
import SVGImgPicked from "./../../assets/PickedImage.svg";
import SVGImgDelivered from "./../../assets/DeliveredImage.svg";
import {
  verifyAssignedStatus,
  verifyConfirmedStatus,
  verifyPickedStatus,
  verifyReadyStatus,
} from "../../utils";
import AppText from "../Buttons/AppText";
import { themeColors } from "../../utils/Theme/Colors";
import React from "react";


const DeliveredOrder = ({
  confirmedStatus,
  LastStatus,
  readyStatus,
  assigned,
  pickedUp,
  notAssigned,
  delivered,
}) => {
  
  return (
    <View style={styles.OrderStatusView}>
      <View style={styles.hightContainer}>
        <View style={styles.container}>
          <View style={styles.dashesContainer}>
            <DashedLine
              dashLength={10}
              dashThickness={2}
              dashGap={5}
              dashColor={themeColors.btnGreen}
              axis="vertical"
              style={{
                height: "20%",

                alignSelf: "center",
                marginVertical: 5,
              }}
            />
            {verifyAssignedStatus(assigned, LastStatus) ? (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor={themeColors.btnGreen}
                axis="vertical"
                style={{
                  height: "20%",

                  alignSelf: "center",
                  marginVertical: 5,
                }}
              />
            ) : (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor="#e1e1e1"
                axis="vertical"
                style={{
                  height: "20%",

                  alignSelf: "center",
                  marginVertical: 5,
                }}
              />
            )}

            {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor={themeColors.btnGreen}
                axis="vertical"
                style={{
                  height: "20%",

                  alignSelf: "center",
                  marginVertical: 5,
                }}
              />
            ) : (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor="#e1e1e1"
                axis="vertical"
                style={styles.dashLineStyle}
              />
            )}
            {verifyReadyStatus(readyStatus, LastStatus) ? (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor={themeColors.btnGreen}
                axis="vertical"
                style={styles.dashLineStyle}
              />
            ) : (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor="#e1e1e1"
                axis="vertical"
                style={styles.dashLineStyle}
              />
            )}
            {verifyPickedStatus(pickedUp, LastStatus) ? (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor={themeColors.btnGreen}
                axis="vertical"
                style={styles.dashLineStyle}
              />
            ) : (
              <DashedLine
                dashLength={10}
                dashThickness={2}
                dashGap={5}
                dashColor="#e1e1e1"
                axis="vertical"
                style={styles.dashLineStyle}
              />
            )}
          </View>

          <View style={styles.imagesStyleContainer}>
            {notAssigned?.status != "" ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}
            {verifyAssignedStatus(assigned, LastStatus) ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}

            {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}

            {verifyReadyStatus(readyStatus, LastStatus) ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}

            {verifyPickedStatus(pickedUp, LastStatus) ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}

            {Boolean(delivered) ? (
              <View style={styles.imageContainer}>
                <Image
                  style={styles.imageStyle}
                  source={require("./../../assets/CheckedImage.png")}
                />
              </View>
            ) : (
              <View style={styles.emptyCircleStyle}></View>
            )}
          </View>
        </View>
        <View style={styles.imagesMasquotContainer}>
          <View style={styles.imagesMasquotContent}>
            <View style={styles.imageContent}>
              <SVGImgPlaced style={{ alignSelf: "center" }} />
            </View>
            <View style={styles.textContainer}>
              <AppText fontSize={12} fontWeight={700} color="black">
                COMMANDE PLACEE
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Nous Avons Récu Votre Commande Avec Succès
              </AppText>
              {notAssigned?.status != "" ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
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
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
          <View style={styles.imagesMasquotContent}>
            <View
              style={[
                !Boolean(verifyAssignedStatus(assigned, LastStatus))
                  ? { opacity: 0.4 }
                  : { opacity: 1 },
                styles.imageContent,
              ]}
            >
              <SVGImgAccepted style={{ alignSelf: "center" }} />
            </View>
            <View style={styles.textContainer}>
              <AppText fontSize={12} fontWeight={700} color="black">
                COMMANDE ACCEPTEE
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Votre Commande a été Acceptée
              </AppText>
              {verifyAssignedStatus(assigned, LastStatus) ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
                >
                  {moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(assigned?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                </AppText>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
          <View style={styles.imagesMasquotContent}>
            <View
              style={[
                !Boolean(verifyConfirmedStatus(confirmedStatus, LastStatus))
                  ? { opacity: 0.4 }
                  : { opacity: 1 },
                styles.imageContent,
              ]}
            >
              <SVGImgConfirmed style={{ alignSelf: "center" }} />
            </View>
            <View style={styles.textContainer}>
              <AppText fontSize={12} fontWeight={700} color="black">
                EN COURS DE PREPARATION
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Votre Pizza est en cours de preparation
              </AppText>
              {verifyConfirmedStatus(confirmedStatus, LastStatus) ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
                >
                  {moment(confirmedStatus?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(
                        confirmedStatus?.date,
                        "DD/MM/YYYY HH:mm:ss"
                      ).format("HH:mm")}
                </AppText>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
          <View style={styles.imagesMasquotContent}>
            <View
              style={[
                !Boolean(verifyReadyStatus(readyStatus, LastStatus))
                  ? { opacity: 0.4 }
                  : { opacity: 1 },
                styles.imageContent,
              ]}
            >
              <SVGImgReady style={{ alignSelf: "center" }} />
            </View>
            <View
              style={{
                width: "60%",
                backgroundColor: "#fff",
                justifyContent: "flex-end",
              }}
            >
              <AppText fontSize={12} fontWeight={700} color="black">
                PRETE
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Votre Pizza est Prete
              </AppText>
              {verifyReadyStatus(readyStatus, LastStatus) ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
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
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
          <View style={styles.imagesMasquotContent}>
            <View
              style={[
                !Boolean(verifyPickedStatus(pickedUp, LastStatus))
                  ? { opacity: 0.4 }
                  : { opacity: 1 },
                styles.imageContent,
              ]}
            >
              <SVGImgPicked fontSize={10} style={{ alignSelf: "center" }} />
            </View>
            <View style={styles.textContainer}>
              <AppText fontSize={12} fontWeight={700} color="black">
                RECUPEREE PAR LE LIVREUR
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Votre Pizza est en route
              </AppText>

              {verifyPickedStatus(pickedUp, LastStatus) ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
                >
                  {moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(pickedUp?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                </AppText>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
          <View style={styles.imagesMasquotContent}>
            <View
              style={[
                !Boolean(delivered) ? { opacity: 0.4 } : { opacity: 1 },
                styles.imageContent,
              ]}
            >
              <SVGImgDelivered fontSize={10} style={{ alignSelf: "center" }} />
            </View>
            <View style={styles.textContainer}>
              <AppText fontSize={12} fontWeight={700} color="black">
                LIVREE
              </AppText>
              <AppText fontSize={12} fontWeight={500} color="gray">
                Bon Appetit
              </AppText>
              {Boolean(delivered?.status) ? (
                <AppText
                  fontSize={14}
                  fontWeight={600}
                  color={themeColors.btnGreen}
                  style={styles.OrderStatusActiveTimeText}
                >
                  {moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                    "HH:mm"
                  ) == "Invalid date"
                    ? "-- : --"
                    : moment(delivered?.date, "DD/MM/YYYY HH:mm:ss").format(
                        "HH:mm"
                      )}
                </AppText>
              ) : (
                <Text style={styles.OrderStatusActiveTimeText}></Text>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  OrderTrackingView: {
    display: "flex",
    flexDirection: "row",
    marginLeft: "10%",
    marginTop: 10,
  },
  OrderTrackingText: { fontSize: 22, fontWeight: "700" },
  OrderStatusView: {
    height: "100%",
    width: "100%",
    paddingLeft: 10,
    // marginTop: 30,
  },
  OrderStatusLine: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    marginTop: 10,
  },
  OrderStatusTimeCircleWrapper: {
    display: "flex",
    flexDirection: "row",
    width: "30%",
    justifyContent: "space-evenly",
  },
  OrderStatusCircleActive: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
    backgroundColor: themeColors.checkTracking,
  },
  OrderStatusActiveTimeText: { fontSize: 16, fontWeight: "700", width: "60%" },
  OrderStatusActiveDescription: {},
  OrderStatusInactiveCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
  },
  OrderStatusCancelCircle: {
    height: 22,
    width: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#707070",
    borderStyle: "solid",
    backgroundColor: themeColors.cancelOrder,
  },
  orderStatusViewContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: "100%",
  },
  orderStatusViewWrapper: {
    height: "100%",
    width: "15%",
    justifyContent: "flex-start",
  },
  dashLinesContainer: {
    position: "absolute",
    zIndex: 1,
    height: "90%",
    alignSelf: "center",
  },
  dashLineStyle: {
    height: "20%",
    alignSelf: "center",
    marginVertical: 5,
  },
  imagesStyleContainer: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    position: "absolute",
    zIndex: 1,
  },
  imageContainer: {
    height: 30,
    width: 30,
    backgroundColor: themeColors.btnGreen,
    borderRadius: 500,
    justifyContent: "center",
    alignItems: "center",
  },
  imageStyle: {
    height: "70%",
    width: "70%",
    resizeMode: "contain",
  },
  emptyCircleStyle: {
    height: 30,
    width: 30,
    backgroundColor: "#fff",
    borderRadius: 500,
    borderColor: themeColors.btnGreen,
    borderWidth: 2,
  },
  imagesMasquotContainer: {
    width: "85%",
    height: "100%",
    paddingVertical: 15,
    justifyContent: "center",
  },
  imagesMasquotContent: {
    width: "100%",
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  imageContent: {
    width: "40%",
    backgroundColor: "white",
  },
  textContainer: {
    width: "60%",
    backgroundColor: "#fff",
    justifyContent: "flex-end",
  },
  hightContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: "100%",
  },
  container: {
    height: "100%",
    width: "15%",
    justifyContent: "flex-start",
  },
  dashesContainer: {
    position: "absolute",
    zIndex: 1,
    height: "90%",
    alignSelf: "center",
  },
});
export default DeliveredOrder;
