import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import DefaultPizzaList from "../components/card/DefaultPizzaList";


export const PizzaDefaultScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modalhidden, setModalHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
    const [myQuantity, setMyQuantity] = useState(1);
    const [pizzaSize, setPizzaSize] = useState("S");
  const navigation: any = React.useContext(NavigationContext);

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <View style={{ height: "100%" }}>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>

          <View style={{ height: "65%", justifyContent: "center" }}>
            <DefaultPizzaList
              setModalHidden={setModalHidden}
              sellingType={sellingType}
            />
          </View>
          <View
            style={{
              height: "25%",
              width: "100%",
              justifyContent: "flex-start",
            }}
          >
            <View style={{ height: "30%", width: "100%" }}>
              <AppButton
                onPress={() => navigation.navigate("PizzaSize")}
                title={"start"}
                textColor={themeColors.TextColor}
                fontSize={20}
                fontWeigth={700}
                style={[
                  sellingType == "delivery"
                    ? { backgroundColor: themeColors.primaryColor }
                    : { backgroundColor: themeColors.primaryViolet },
                  styles.startBtn,
                ]}
                width="49%"
              />
            </View>
          </View>
        </View>
      
      </View>
      <View>
        <Modal
          visible={modalhidden}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            onPress={() => setModalHidden(true)}
          >
            <DefaultPizzaCommande
              setModalHidden={setModalHidden}
              modalhidden={modalhidden}
              state={state}
              setState={setState}
              setPrepare={setPrepare}
              setPizzaSize={setPizzaSize}
              setMyQuantity={setMyQuantity}
              myQuantity={myQuantity}
              pizzaSize={pizzaSize}
            />
          </TouchableOpacity>
        </Modal>
      </View>
      <View>
        <Modal
          visible={modelHiddenAddress}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <TouchableOpacity
            testID="ModalbackgroundTouch"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <ModalEditAddress
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
    width: "100%",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  startBtn: {
    height: "90%",
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
    alignItems: "center",
  },
});
