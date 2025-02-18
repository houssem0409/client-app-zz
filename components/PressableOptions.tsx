import React, { useEffect, useState, useContext } from "react";
import {
  Pressable,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import AppText from "./Buttons/AppText";
import { WINDOW_HEIGHT } from "@gorhom/bottom-sheet";
import SvgDinner from "../assets/IconOrdersIncom.svg";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../utils/Theme/Colors";
import AnimatedLottieView from "lottie-react-native";
import { getCatalogueTypes } from "../services/Pizza.service";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";

interface Props {
  catalogueType: string;
  setCatalogueType: (args: string) => void;
  stateAccount: any;
  setModalFavoriteHidden: (args: boolean) => void;
  incommingOrders: any;
  loading: any;
  setDisplayIncommingOrder: (args: boolean) => void;
}

function PressableOptions({
  catalogueType,
  setCatalogueType,
  stateAccount,
  setModalFavoriteHidden,
  incommingOrders,
  loading,
  setDisplayIncommingOrder,
}: Props) {
  const { setNetworkError } = useContext(AppContext) as AppContextType;
  const [types, setTypes] = useState<string[]>([]);
  const [isLoadingTypes, setIsLoadingTypes] = useState(true); // Track loading state

  // Fetch catalogue types dynamically
  useEffect(() => {
    getCatalogueTypes()
      .then((response) => {
        if (response.status === 500) {
          setNetworkError(true);
          return;
        }
        if (response.success && Array.isArray(response.content)) {
          setTypes(response.content);
        }
      })
      .catch((error) => {
        console.error("Error fetching catalogue types:", error);
      })
      .finally(() => {
        setIsLoadingTypes(false); // Set loading to false when fetching is done
      });
  }, []);

  return (
    <View style={styles.pressableOptionContainer}>
      {/* Horizontal ScrollView for Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsScrollView}
      >
        {isLoadingTypes ? (
          <View style={styles.loadingDots}>
            <AppText fontSize={12} color="#939393">...</AppText>
          </View>
        ) : (
          types.map((type) => (
            <TouchableOpacity
              key={type}
              onPress={() => setCatalogueType(type)}
              style={[styles.tabItem, catalogueType === type && styles.activeTab]}
            >
              <AppText
                fontSize={12}
                fontWeight={catalogueType === type ? "800" : "600"}
                color={catalogueType === type ? "#000" : "#939393"}
              >
                {type}
              </AppText>
            </TouchableOpacity>
          ))
        )}
        <View style={styles.emptyView} />
        <TouchableOpacity
          onPress={() => setCatalogueType("Extra")}
          style={[styles.tabItem, catalogueType === "Extra" && styles.activeTab]}
        >
          <AppText
            fontSize={12}
            fontWeight={catalogueType === "Extra" ? "800" : "600"}
            color={catalogueType === "Extra" ? "#000" : "#939393"}
          >
            Extra
          </AppText>
        </TouchableOpacity>
      </ScrollView>

      {/* Favorites and Incoming Orders */}
      <View style={styles.favorisAndIncommingBtnsWrapper}>
        <View
          style={[
            {
              justifyContent: Boolean(stateAccount)
                ? "space-between"
                : "flex-start",
            },
            styles.favIncWrapper,
          ]}
        >
          {/* Favorites Button */}
          <View style={styles.favBtnContainer}>
            <View style={styles.favBtnWrapper}>
              <Pressable
                style={styles.btnFav}
                onPress={() => setModalFavoriteHidden(true)}
              >
                <Icon name="star" size={22} color="white" />
              </Pressable>
            </View>
          </View>

          {/* Incoming Orders Button */}
          <View>
            <View style={styles.btnIncommingContainer}>
              {loading ? (
                <Pressable style={styles.dinnerBtn}>
                  <AnimatedLottieView
                    source={require("../assets/lottie-animations/LoadingAnimation.json")}
                    autoPlay
                    loop
                    style={styles.loadingAnimation}
                  />
                </Pressable>
              ) : (
                <>
                  {incommingOrders.length > 0 && Boolean(stateAccount) ? (
                    <View>
                      <View style={styles.badgeContainer}>
                        <AppText fontSize={10} fontWeight={600} color="#fff">
                          {incommingOrders.length}
                        </AppText>
                      </View>
                      <Pressable
                        style={styles.btnIncomming}
                        onPress={() => setDisplayIncommingOrder(true)}
                      >
                        <SvgDinner fill="#000" />
                      </Pressable>
                    </View>
                  ) : (
                    (incommingOrders.length <= 0 || !Boolean(stateAccount)) && (
                      <Pressable style={styles.dinnerBtn}>
                        <SvgDinner fill="#aaa" />
                      </Pressable>
                    )
                  )}
                </>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pressableOptionContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tabsScrollView: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#000",
  },
  emptyView: {
    width: 1.5,
    height: 20,
    backgroundColor: "#E2E2E2",
    marginHorizontal: 8,
  },
  loadingDots: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingAnimation: {
    alignSelf: "center",
    width: "50%",
    height: "60%",
    justifyContent: "center",
    alignItems: "center",
  },
  favorisAndIncommingBtnsWrapper: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 2,
    flexDirection: "row",
    right: WINDOW_HEIGHT * 0.02,
  },
  favIncWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  favBtnContainer: {
    display: "flex",
    flexDirection: "row",
  },
  favBtnWrapper: {
    height: WINDOW_HEIGHT * 0.06,
    width: WINDOW_HEIGHT * 0.06,
    justifyContent: "center",
    alignContent: "flex-end",
  },
  btnFav: {
    width: "100%",
    height: "100%",
    backgroundColor: themeColors.secondaryColor,
    justifyContent: "center",
    borderRadius: 40,
    alignItems: "center",
  },
  btnIncommingContainer: {
    height: WINDOW_HEIGHT * 0.06,
    width: WINDOW_HEIGHT * 0.06,
    justifyContent: "center",
    alignContent: "flex-end",
    alignSelf: "flex-end",
    marginLeft: 10,
  },
  badgeContainer: {
    height: 15,
    width: 15,
    backgroundColor: themeColors.primaryRedColor,
    borderRadius: 500,
    position: "absolute",
    zIndex: 2,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  btnIncomming: {
    width: "100%",
    height: "100%",
    backgroundColor: themeColors.secondaryColor,
    justifyContent: "center",
    borderRadius: 40,
    alignItems: "center",
  },
  dinnerBtn: {
    width: "100%",
    height: "100%",
    backgroundColor: "#eeeeee",
    justifyContent: "center",
    borderRadius: 40,
    alignItems: "center",
  },
});

export default PressableOptions;
