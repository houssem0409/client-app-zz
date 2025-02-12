import { View, StyleSheet, Pressable } from "react-native";
import { WINDOW_HEIGHT, WINDOW_WIDTH } from "@gorhom/bottom-sheet";
import AppText from "./Buttons/AppText";
import {
  quantityInBasket,
  requestLocationPermission,
  totalPricePickup,
} from "../utils";
import PanierContentCard from "./card/PanierContentCard";
import ValidateAddress from "./card/ValidateAddress";
import ModePayementCard from "./card/ModePayementCard";
import ModePayementCardPickup from "./card/ModePayementCardPickup";
import AnimatedLottieView from "lottie-react-native";
import AppButton from "./Buttons/AppButton";
import { themeColors } from "../utils/Theme/Colors";
import { LinearGradient } from "expo-linear-gradient";
import { useSelector, useStore } from "react-redux";
import React, { useState } from "react";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import { Store } from "redux";

const FullBasket = ({
  viderPanierAction,
  selectedAddress,
  distanceToStore,
  loadingPayement,
  setModelHiddenAddress,
  setModePayement,
  modePayement,
  setModalSwitch,
  doGetLocation,
  payer,
  navigation,
  shortestLocation,
  isFirstOrder,
}) => {
  const store = useStore() as Store;
  const [loading, setLoading] = useState(false);

  const { sellingType, statusPermission, setStatusPermission } =
    React.useContext(AppContext) as AppContextType;
  let sold = useSelector(
    (state: Storage) => state?.entities?.walletSlice?.sold
  );
  const statusUser = useSelector(
    (state: Storage) => state?.entities?.accountStatusSlice?.status
  );
  const currentLoc = useSelector(
    (state: Storage) => state?.entities?.locationSlice?.user
  );
  const addressStore = useSelector(
    (state: Storage) => state?.entities?.addressSlice?.address
  );
  const stateProducts = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.product
  );
  const extraStateSelector = useSelector(
    (state: Storage) => state?.entities?.orderSlice?.extra
  );

  const activeStores: any = useSelector((state: Storage) => {
    return [...state.entities?.activeStoresSlice?.allStores]; // Creates a new array
  });

  const anyActiveStore = () => {
    // Check if there's any store with 'active' set to true
    return activeStores.some((store) => store?.store?.active === true);
  };
  const doGetLocationPress = () => {
    requestLocationPermission(
      setStatusPermission,
      store,
      setLoading,
      null,
      () => {}
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText
          fontSize={14}
          fontWeight={400}
          style={{ justifyContent: "center" }}
        >
          {quantityInBasket(stateProducts, extraStateSelector)} Produits
        </AppText>
        <Pressable
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          onPress={viderPanierAction}
          disabled={loadingPayement}
        >
          <AppText
            color={themeColors.primaryRedColor}
            fontSize={12}
            fontWeight={400}
            style={{ lineHeight: 18 }}
          >
            vider le panier
          </AppText>
        </Pressable>
      </View>
      <View
        testID="panier-card-test-id"
        style={[
          Boolean(statusUser) &&
          (Boolean(addressStore?.name) ||
            Boolean(selectedAddress?.name) ||
            Boolean(currentLoc?.name))
            ? { height: "47%", marginBottom: 15 }
            : { height: "53%", marginBottom: 10 },
          { width: "100%" },
        ]}
      >
        <PanierContentCard
          ExtraListState={extraStateSelector}
          ProductListState={stateProducts}
          deliveryDistance={distanceToStore}
          shortestLoc={shortestLocation}
          isFirstOrder={isFirstOrder}
          loadingPayement={loadingPayement}
        />
      </View>
      {Boolean(statusUser) &&
      (Boolean(addressStore?.name) ||
        Boolean(selectedAddress?.name) ||
        Boolean(currentLoc?.name)) &&
      statusPermission == "granted" ? (
        <LinearGradient
          colors={
            !anyActiveStore()
              ? ["#808080", "#D0D0D0"]
              : sellingType == "delivery"
              ? ["#156D58", themeColors.btnGreen]
              : ["#156D58", themeColors.btnGreen]
          }
          style={[
            Boolean(statusUser) &&
            (Boolean(addressStore?.name) ||
              Boolean(selectedAddress?.name) ||
              Boolean(currentLoc?.name))
              ? { height: "47%" }
              : { height: "47%" },
            {
              backgroundColor: "rgba(21, 155, 123, 0.8)",
              borderRadius: 16,
              zIndex: 0,
            },
          ]}
        >
          <View style={styles.payementCardContainer}>
            <View style={{ height: "20%", marginBottom: 10 }}>
              <ValidateAddress
                setModelHiddenAddress={setModelHiddenAddress}
                setModalSwitch={setModalSwitch}
                loadingPayement={loadingPayement}
              />
            </View>
            <View
              testID="modePayement-test-id"
              style={{
                height: "20%",
                justifyContent: "flex-start",
              }}
            >
              {sellingType == "delivery" ? (
                <ModePayementCard
                  setModePayement={setModePayement}
                  modePayement={modePayement}
                  deliveryDistance={distanceToStore}
                  loadingPayement={loadingPayement}
                />
              ) : (
                <ModePayementCardPickup
                  setModePayement={setModePayement}
                  modePayement={modePayement}
                  deliveryDistance={distanceToStore}
                  loadingPayement={loadingPayement}

                />
              )}
            </View>
            <View
              testID="btn-next-test-id"
              style={{
                justifyContent: "center",
                height: "35%",
              }}
            >
              {loadingPayement ? (
                // valider
                <AnimatedLottieView
                  source={require("./../assets/lottie-animations/LoadingAnimation.json")}
                  autoPlay
                  loop
                  style={styles.animationLoadStyle}
                />
              ) : (
                <AppButton
                  disabled={false}
                  onPress={() => payer()}
                  title={"Passer la commande"}
                  color={themeColors.primaryColor}
                  textColor={
                    sellingType != "delivery" &&
                    totalPricePickup(stateProducts) > sold
                      ? "#AAAAAA"
                      : themeColors.btnGreen
                  }
                  fontSize={16}
                  fontWeigth={600}
                  style={[
                    totalPricePickup(stateProducts) > sold.toFixed(3) ? {} : {},
                    styles.nextbtn,
                  ]}
                  width="49%"
                />
              )}
              {!anyActiveStore() ? (
                <AppText
                  style={{
                    width: "100%",
                    textAlign: "center",
                    marginTop: 3,
                  }}
                  color="#CA4141"
                >
                  Aucun store n'est disponible{" "}
                </AppText>
              ) : (
                <></>
              )}
            </View>
          </View>
        </LinearGradient>
      ) : (
        <LinearGradient
          colors={
            sellingType == "delivery"
              ? ["#156D58", themeColors.btnGreen]
              : ["#156D58", themeColors.btnGreen]
          }
          style={styles.noAddressContent}
        >
          <AppText style={{ textAlign: "center", marginBottom: 10 }}>
            Ajouter l'adresse de la livraison pour passer la commande!{" "}
          </AppText>
          <View style={styles.positionDetectWrapper}>
            <Pressable
              style={{
                paddingVertical: 5,
                paddingHorizontal: 15,
                backgroundColor: "#FFDF9F",
                borderRadius: 500,
                justifyContent: "center",
              }}
              onPress={() =>
                Boolean(statusUser)
                  ? doGetLocationPress()
                  : navigation.navigate("Login")
              }
              disabled={loadingPayement}
            >
              <AppText fontSize={14} fontWeight={400}>
                Détecter ma position
              </AppText>
            </Pressable>
            <Pressable
              style={{
                padding: 10,
                backgroundColor: themeColors.quaternary,
                borderRadius: 500,
                justifyContent: "center",
              }}
              onPress={() =>
                Boolean(statusUser)
                  ? setModelHiddenAddress(true)
                  : navigation.navigate("Login")
              }
              disabled={loadingPayement}
            >
              <AppText fontSize={14} fontWeight={600}>
                Ajouter une adresse
              </AppText>
            </Pressable>
          </View>
        </LinearGradient>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  nextbtn: {
    height: WINDOW_HEIGHT * 0.065,
    width: "90%",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
    borderColor: themeColors.btnGreen,
  },
  container: {
    width: "100%",
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: WINDOW_WIDTH,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  payementCardContainer: {
    height: "100%",
    paddingVertical: 15,
    borderRadius: 16,
    zIndex: 2,
  },
  animationLoadStyle: {
    alignSelf: "center",
    width: "100%",
    height: "50%",
    justifyContent: "center",
  },
  noAddressContent: {
    height: "50%",
    paddingVertical: 15,
    borderRadius: 16,
    zIndex: 0,
    justifyContent: "flex-start",
  },
  positionDetectWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
});
export default FullBasket;
