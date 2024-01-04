import React, { useState } from "react";

import {
  StyleSheet,
  FlatList,
  View,
  RefreshControl,
  SafeAreaView,
} from "react-native";

import Constants from "expo-constants";

import CustomHeader from "../components/headers/CustomHeader";

import { useSelector } from "react-redux";

import { BlurView } from "@react-native-community/blur";

import { TransactionsHistoryTypes } from "../utils/interfaces/transactionsHistory";

import getTransactionsHistory from "../services/wallet-steps/get-transactions-history";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";
import AnimatedLottieView from "lottie-react-native";

const TransactionsHistory = (): JSX.Element => {
  const walletSold: number = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const [loading, setLoading] = useState(false);
  function convertToShortNumber(num: number): string {
    if (num >= 1000 && num < 1000000) {
      return (num / 1000)?.toFixed(1).toString() + "k";
    } else if (num >= 1000000 && num < 1000000000) {
      return (num / 1000000)?.toFixed(1).toString() + "m";
    } else if (num >= 1000000000 && num < 1000000000000) {
      return (num / 1000000000)?.toFixed(1).toString() + "b";
    } else {
      return num.toString();
    }
  }
  const [refreshing, setRefreshing] = React.useState<boolean>(false);

  const [page, setPage] = React.useState<number>(1);

  const [listSize, setListSize] = React.useState<number>(0);

  const [transactionHistoryData, setTransactionHisotyData] = React.useState<
    TransactionsHistoryTypes[]
  >([]);

  function onRefresh() {
    setRefreshing(true);
    setPage(1);
    setTransactionHisotyData([]);
    setRefreshing(false);
    getTransactionsHistory({
      page,
      callback: setTransactionHisotyData,
      setLoading: setLoading,
    });
    setListSize(transactionHistoryData.length);
  }
  function formatDate(inputDate) {
    const date = new Date(inputDate);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/ ${month}/ ${year}`;
  }
  React.useEffect(() => {
    getTransactionsHistory({
      page,
      callback: setTransactionHisotyData,
      setLoading: setLoading,
    });
  }, [page]);

  return (
    <View
      style={[
        styles.screenContainer,
        { backgroundColor: themeColors.whiteColor },
      ]}
    >
      <CustomHeader title="Historique de transactions" />
      <SafeAreaView
        style={[
          styles.container,
          {
            shadowColor: themeColors?.thirdBorderGreen,
          },
        ]}
      >
        <BlurView
          blurType="light"
          blurAmount={1}
          style={styles.headerContainer}
          overlayColor="transparent"
          reducedTransparencyFallbackColor=""
          enabled={true}
        />
        <View
          style={[
            styles.header,
            {
              backgroundColor: "#F1FFFC",
            },
          ]}
        >
          <AppText fontSize={18} fontWeight={400}>
            Balance
          </AppText>

          <View style={styles.rowContainer}>
            {walletSold == 0 ? (
              <AppText fontSize={16} fontWeight={600}>
                0
                <AppText fontSize={12} fontWeight={500}>
                  ,000
                </AppText>
              </AppText>
            ) : (
              <AppText fontSize={16} fontWeight={600}>
                {convertToShortNumber(walletSold)?.split(".")?.[0]}
                <AppText fontSize={12} fontWeight={500}>
                  ,
                  {convertToShortNumber(walletSold)
                    ?.split(".")?.[1]
                    ?.substring(0, 3)}{" "}
                </AppText>
              </AppText>
            )}

            <View style={styles.currencyContainer}>
              <AppText fontSize={10} fontWeight={400}>
                DT
              </AppText>
            </View>
          </View>
        </View>
      </SafeAreaView>
      {loading ? (
        <View style={{ height: "100%", width: "100%" }}>
          <AnimatedLottieView
            source={require("./../assets/lottie-animations/LoadingAnimation.json")}
            autoPlay
            loop
            style={{
              alignSelf: "center",
              width: "50%",
              height: "60%",
              justifyContent: "center",
              alignItems: "center",
            }}
          />
        </View>
      ) : (
        <>
          {transactionHistoryData?.length > 0 ? (
            <FlatList
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              onEndReached={() => {
                if (listSize !== transactionHistoryData.length) {
                  setListSize(transactionHistoryData.length);
                  setPage((oldData) => oldData + 1);
                }
              }}
              onEndReachedThreshold={0.5}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              data={transactionHistoryData}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View
                  style={[
                    styles.transactionsCardContainer,
                    {
                      borderColor: themeColors.profileInputBgColor,
                    },
                  ]}
                >
                  <View style={styles.transactionDateAndFeesContainer}>
                    <AppText fontWeight={500} fontSize={16}>
                      {item?.type?.toUpperCase() === "SEND"
                        ? "Vous avez envoyé"
                        : "Vous avez reçu"}
                    </AppText>
                    <View style={styles.transactionDateAndFeesContainer}>
                      <AppText
                        fontSize={16}
                        fontWeight={600}
                        color={
                          item?.type?.toUpperCase() === "SEND"
                            ? themeColors.yellowGold
                            : "#159B7B"
                        }
                      >
                        {item?.type?.toUpperCase() === "SEND" ? " " : "+"}
                        {item?.Amount?.toString()?.split(".")?.[0]}
                      </AppText>
                      <AppText
                        fontSize={13}
                        fontWeight={600}
                        color={
                          item?.type?.toUpperCase() === "SEND"
                            ? themeColors.yellowGold
                            : "#159B7B"
                        }
                      >
                        .{item?.Amount?.toString()?.split(".")?.[1]}
                      </AppText>
                      <View style={styles.currencyContainer}>
                        <AppText
                          fontSize={8}
                          fontWeight={600}
                          color={
                            item?.type?.toUpperCase() === "SEND"
                              ? themeColors.yellowGold
                              : "#159B7B"
                          }
                        >
                          DT
                        </AppText>
                      </View>
                    </View>
                  </View>

                  <AppText fontWeight={400} fontSize={14}>
                    {item?.phoneNumber}
                  </AppText>

                  {item?.note && item?.note?.length ? (
                    <AppText
                      style={styles.notesStyle}
                      fontWeight={400}
                      fontSize={12}
                    >
                      {item?.note}
                    </AppText>
                  ) : null}
                  <View style={styles.transactionDateAndFeesContainer}>
                    <View style={styles.rowContainer}>
                      <AppText
                        fontSize={14}
                        fontWeight={400}
                        style={styles.timeStyle}
                      >
                        {/* {moment(item?.CreationDate).format(
                          "DD/MM/YYYY HH:mm:ss"
                        )} */}
                        {formatDate(item?.CreationDate)}
                      </AppText>
                    </View>
                  </View>
                </View>
              )}
              ListHeaderComponent={() => (
                <>
                  <View style={styles.extraViewStyle} />
                </>
              )}
            />
          ) : (
            <AnimatedLottieView
              source={require("./../assets/lottie-animations/emptyTransactions.json")}
              autoPlay
              loop
              style={{
                alignSelf: "center",
                width: "100%",
                height: "70%",
                justifyContent: "center",
              }}
            />
          )}
        </>
      )}
    </View>
  );
};

export default TransactionsHistory;

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  container: {
    top: 50,
    width: "100%",
    position: "absolute",
    zIndex: 1,
  },
  headerContainer: {
    position: "absolute",
    zIndex: 1,
    marginTop: Constants.statusBarHeight,
    width: "100%",
  },
  header: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    width: "100%",
    paddingHorizontal: 10,
    flexDirection: "row",
  },
  transactionsCardContainer: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 10,
    borderRadius: 12,
    borderWidth: 0.8,
    marginBottom: 10,
    backgroundColor: "#FFFBF6",
  },
  notesStyle: {
    marginTop: 4,
  },
  transactionDateAndFeesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    alignItems: "center",
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  timeStyle: {
    marginLeft: 2,
  },
  currencyContainer: {
    alignSelf: "flex-start",
    marginLeft: 2,
  },
  extraViewStyle: {
    height: 68,
  },
});
