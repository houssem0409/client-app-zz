import React from "react";

import {
  StyleSheet,
  FlatList,
  View,
  RefreshControl,
  SafeAreaView,
} from "react-native";

import Constants from "expo-constants";

import CustomHeader from "../components/headers/CustomHeader";



import { Store } from "redux";
import { useSelector } from "react-redux";

import { BlurView } from "@react-native-community/blur";

import { TransactionsHistoryTypes } from "../utils/interfaces/transactionsHistory";

import getTransactionsHistory from "../services/wallet-steps/get-transactions-history";
import { themeColors } from "../utils/Theme/Colors";
import AppText from "../components/Buttons/AppText";

const TransactionsHistory = (): JSX.Element => {



  const walletSold: number = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );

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
    });
    setListSize(transactionHistoryData.length);
  }

  React.useEffect(() => {
    getTransactionsHistory({
      page,
      callback: setTransactionHisotyData,
    });
  }, [page]);

  return (
    <View
      style={[
        styles.screenContainer,
        { backgroundColor: themeColors.whiteColor },
      ]}
    >
      <CustomHeader title="Historique de transactions"/>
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
          autoUpdate={true}
          enabled={true}
        >
          <View
            style={[
              styles.header,
              {
                backgroundColor: themeColors.profileInputBgColor,
              },
            ]}
          >
            <AppText fontSize={18} fontWeight={900}>
              Balance
            </AppText>

            <View style={styles.rowContainer}>
              <AppText fontSize={18} fontWeight={900}>
                {walletSold.toFixed(3)?.toString()?.split(".")?.[0]}
              </AppText>
              <AppText fontSize={15} fontWeight={900}>
                .{walletSold.toFixed(3)?.toString()?.split(".")?.[1]}
              </AppText>
              <View style={styles.currencyContainer}>
                <AppText fontSize={10} fontWeight={900}>
                  DT
                </AppText>
              </View>
            </View>
          </View>
        </BlurView>
      </SafeAreaView>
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
            <AppText fontWeight={700} fontSize={16}>
              {item?.type?.toUpperCase() === "SEND"
                ? "You sent"
                : "You recieve"}
            </AppText>

            {item?.note && item?.note?.length ? (
              <AppText style={styles.notesStyle} fontSize={12}>
                {item?.note}
              </AppText>
            ) : null}
            <View style={styles.transactionDateAndFeesContainer}>
              <View style={styles.rowContainer}>
                <AppText>
                  {item?.CreationDate?.toLocaleLowerCase().split(",")?.[0]}
                </AppText>
                <AppText fontSize={12} style={styles.timeStyle}>
                  {item?.CreationDate?.split(",")?.[1]}
                </AppText>
              </View>
              <View style={styles.transactionDateAndFeesContainer}>
                <AppText
                  fontSize={16}
                  fontWeight={700}
                  color={
                    item?.type?.toUpperCase() === "SEND"
                      ? themeColors.yellowGold
                      : themeColors.thirdBorderGreen
                  }
                >
                  {item?.type?.toUpperCase() === "SEND" ? " " : "+"}
                  {item?.Amount?.toFixed(3)?.toString()?.split(".")?.[0]}
                </AppText>
                <AppText
                  fontSize={13}
                  fontWeight={700}
                  color={
                    item?.type?.toUpperCase() === "SEND"
                      ? themeColors.yellowGold
                      : themeColors.thirdBorderGreen
                  }
                >
                  .{item?.Amount?.toFixed(3)?.toString()?.split(".")?.[1]}
                </AppText>
                <View style={styles.currencyContainer}>
                  <AppText
                    fontSize={8}
                    fontWeight={700}
                    color={
                      item?.type?.toUpperCase() === "SEND"
                        ? themeColors.yellowGold
                        : themeColors.thirdBorderGreen
                    }
                  >
                    DT
                  </AppText>
                </View>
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
