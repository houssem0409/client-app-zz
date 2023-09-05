import { ScrollView, View, StyleSheet } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";
import AppText from "../Buttons/AppText";

import {
  deliveryFeesCalculate,
  totalPrice,
  totalPriceInBasket,
} from "../../utils";
import PanierItem from "./PanierItem";
import { AppContext, AppContextType } from "../../utils/Theme/ThemeContext";
import React, { useEffect } from "react";
import Pizza from "../../utils/interfaces/Pizza";
import ExtraLine from "./ExtraLine";
import { useSelector } from "react-redux";

interface props {
  ProductListState: Pizza[];
  deliveryDistance: number;
}

const PanierContentCard = ({
  ProductListState,
  deliveryDistance,
  ExtraListState,
}: any) => {
  const { sellingType } = React.useContext(AppContext) as AppContextType;

  const extraStateList = useSelector(
    (state: Storage) => state.entities.orderSlice.extra
  );

  return (
    <View
      style={{
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ScrollView
        testID="items-wrapper-id"
        showsVerticalScrollIndicator={false}
        style={{ height: "18%" }}
      >
        <>
          {ProductListState.length ? (
            ProductListState?.map((prod: Pizza, index: any) => (
              <View key={index} testID="item-test">
                <PanierItem prod={prod} />
              </View>
            ))
          ) : (
            <></>
          )}
        </>
        {extraStateList.length > 0 ? (
          <View
            style={{
              height: 30,
              justifyContent: "center",
              paddingHorizontal: 15,
            }}
          >
            <View
              style={{
                width: "80%",
                alignSelf: "center",
                height: 1.5,
                backgroundColor: "#e2e2e2e2",
              }}
            />
            <AppText fontSize={16} fontWeight={600}>Extra :</AppText>
          </View>
        ) : (
          <></>
        )}
        <>
          {ExtraListState?.length > 0 ? (
            ExtraListState?.map((ext, index) => (
              <View key={index}>
                <ExtraLine ext={ext} />
              </View>
            ))
          ) : (
            <></>
          )}
        </>
      </ScrollView>
      {sellingType == "delivery" ? (
        <View style={styles.deliveryView} testID="delivery-test-id">
          <AppText
            fontSize={16}
            fontWeight={400}
            color={themeColors.validPayement}
            style={styles.deliveryText}
          >
            Delivery{" "}
          </AppText>

          {Boolean(deliveryDistance) ? (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AppText fontSize={16} fontWeight={600}>
                  {deliveryFeesCalculate(deliveryDistance)}
                  <AppText fontSize={12} fontWeight={500}>
                    , 000
                  </AppText>
                </AppText>
              </View>
              <AppText
                fontSize={10}
                fontWeight={600}
                style={{ alignSelf: "flex-start" }}
              >
                DT
              </AppText>
            </View>
          ) : (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AppText fontSize={16} fontWeight={600}>
                  -
                  <AppText fontSize={12} fontWeight={500}>
                    , ---
                  </AppText>
                </AppText>
              </View>
              <AppText
                fontSize={10}
                fontWeight={600}
                style={{ alignSelf: "flex-start" }}
              >
                DT
              </AppText>
            </View>
          )}
        </View>
      ) : (
        <></>
      )}
      <View
        style={{
          height: 0,
          width: "100%",
          backgroundColor: "#707070",
          borderRadius: 0.4,
          borderStyle: "solid",
          borderColor: "#707070",
          borderWidth: 0.5,
          alignSelf: "center",
          marginTop: 10,
        }}
      ></View>
      <View style={styles.ViewTotal}>
        <AppText fontWeight={600} fontSize={16} testID="total">
          Totale
        </AppText>
        <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {sellingType == "delivery" ? (
              <AppText fontSize={16} fontWeight={600}>
                {
                  totalPriceInBasket(
                    ProductListState,
                    extraStateList,
                    deliveryDistance
                  ).split(".")[0]
                }
                <AppText fontSize={12} fontWeight={500}>
                  ,
                  {totalPriceInBasket(
                    ProductListState,
                    extraStateList,
                    deliveryDistance
                  )
                    .split(".")[1]
                    .substring(0, 3)}{" "}
                </AppText>
              </AppText>
            ) : (
              <AppText fontSize={16} fontWeight={600}>
                {
                  totalPriceInBasket(ProductListState, extraStateList).split(
                    "."
                  )[0]
                }
                <AppText fontSize={12} fontWeight={500}>
                  ,
                  {totalPriceInBasket(ProductListState, extraStateList)
                    .split(".")[1]
                    .substring(0, 3)}{" "}
                </AppText>
              </AppText>
            )}
          </View>
          <AppText
            fontSize={10}
            fontWeight={600}
            style={{ alignSelf: "flex-start" }}
          >
            DT
          </AppText>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  deliveryView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    width: "85%",
    alignSelf: "center",
  },
  deliveryText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  deliveryPriceText: {
    fontSize: 16,
    color: themeColors.validPayement,
  },
  ViewTotal: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingTop: 10,
    width: "90%",
    alignSelf: "center",
  },
  TotalText: {
    fontSize: 16,
    fontWeight: "400",
    color: themeColors.TextColor,
  },
  nextbtn: {
    height: 40,
    width: "84%",
    backgroundColor: themeColors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "black",
  },
});
export default PanierContentCard;
