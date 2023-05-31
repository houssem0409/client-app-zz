import React, { useEffect, useState } from "react";
import { StyleSheet, View, Pressable, ScrollView } from "react-native";
import { themeColors } from "../../utils/Theme/Colors";

import { useSelector, useStore } from "react-redux";
import CloseIcon from "react-native-vector-icons/AntDesign";
import LocationPin from "react-native-vector-icons/MaterialIcons";

import { Store } from "redux";
import AppText from "../Buttons/AppText";
import { NavigationContext, useIsFocused } from "@react-navigation/native";
import { getAllStores } from "../../services/Store.service";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";
import CardStore from "../card/CardStore";
import AnimatedLottieView from "lottie-react-native";
interface CStore {
  publicKey: string;
  store: {
    id: string;
    phoneNumber: string;
    name: string;
    adresses: {
      name: string;
      latitude: number;
      longtitude: number;
    };
  };
}
interface props {
  setModelHiddenAddress: (args: boolean) => void;
}

const ModalChooseStore = ({ setModelHiddenAddress }: props) => {
  const state = useSelector(
    (state: Storage) => state.entities.favoriteSlice.product
  );
  const isFocused = useIsFocused();
  const [storeList, setStoreList] = useState<CStore[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  // const bottomSheetRef = useRef<BottomSheet>(null);
  const { setNetworkError, setScreenRedirection, sellingType } =
    React.useContext(TodoContext) as TodoContextType;
  const [loading, setLoading] = useState(false);
  const navigation: any = React.useContext(NavigationContext);

  const store = useStore() as Store;
  const doGetAllStores = () => {
    setLoading(true);
    getAllStores()
      .then((response) => {
        if (response.status == 500) {
          setLoading(false);
          setScreenRedirection("PizzaStore");
          setNetworkError(true);
          return;
        }
        if (!response.success) {
          setLoading(false);
          setError(true);
          return;
        }
        if (response.success) {
          setLoading(false);
          setStoreList(response.content);
          setSuccess(true);
        }
      })
      .catch((error) => {
        setLoading(false);

        console.log(error);
      });
  };

  useEffect(() => {
    doGetAllStores();
  }, []);
  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View
          style={{
            width: "98%",
            justifyContent: "flex-start",
            alignSelf: "center",
            height: "8%",
            borderRadius: 15,
            borderStyle: "solid",
            borderColor: themeColors.TextColor,
            backgroundColor: "white",
            padding: 10,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Pressable style={{ flex: 1, height: "100%" }}>
              <LocationPin name="location-pin" size={24} />
            </Pressable>
            <View style={{ flex: 3, height: 0 }}>
              <View style={{ alignSelf: "center", height: 50 }}>
                <AppText fontSize={18}>Choisissez un magasin</AppText>
              </View>
            </View>
            <Pressable
              style={{ flex: 1, alignItems: "flex-end" }}
              onPress={() => setModelHiddenAddress(false)}
            >
              <CloseIcon name="close" size={24} />
            </Pressable>
          </View>
        </View>
        <View>
          {loading ? (
            <View>
              <AnimatedLottieView
                source={require("./../../assets/lottie-animations/LoadingAnimation.json")}
                autoPlay
                loop
                style={{
                  alignSelf: "center",
                  width: "50%",
                  height: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              />
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {storeList.length > 0 ? (
                storeList?.map((currentStore: CStore, index: any) => (
                  <View testID="Stores-container-test-id" key={index}>
                    <CardStore
                      currentStore={currentStore}
                      // setInitialRegionMap={setModelHiddenAddress}
                      setModalHiden={setModelHiddenAddress}
                    />
                  </View>
                ))
              ) : (
                <></>
              )}
            </ScrollView>
          )}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "100%",
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
  },

  favoritePizzaWrapper: {
    width: "95%",
    alignSelf: "center",
    backgroundColor: themeColors.favoriteCardColor,
    justifyContent: "space-evenly",
    borderRadius: 9,
    borderColor: themeColors.primaryColor,
    borderWidth: 2,
    marginHorizontal: 10,
    paddingVertical: 10,
  },
  PizzaTitle: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 8,
    paddingRight: 10,
  },
  textPizzaTitle: { fontSize: 18, fontWeight: "500", marginLeft: 5 },
  PizzaDetailsView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 30,
    paddingRight: 10,
  },
  pizzaQuantity: { fontWeight: "700", fontSize: 18 },
  pizzaPrice: { fontWeight: "700", fontSize: 16 },
});
export default ModalChooseStore;
