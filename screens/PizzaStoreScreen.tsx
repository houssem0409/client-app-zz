import React, { useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Modal,
  Text,
  Pressable,
} from "react-native";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
// import SVGImg from "./../assets/pizza.svg";
import MapView from "react-native-maps";
import ModalStore from "../components/modals/ModalStore";
import { Icon } from "react-native-vector-icons/Icon";
import IconCircle from "react-native-vector-icons/FontAwesome";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export const PizzaStoreScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [clickedCheese, setClickedCheese] = useState();
  const [ingrediantType, setIngrediantType] = useState("légumes");
  const [modalhidden, setModalHidden] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const [modelHiddenMapStore, setModelHiddenMapStore] = useState(false);

  const [composition, setComposition] = useState([]);
  const [modalsavehidden, setModalSaveHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const navigation: any = React.useContext(NavigationContext);
  const [modalFavoriteHidden, setModalFavoriteHidden] = useState(false);

  const handlePizzaSize = (value: any) => {
    setPizzaPriceSize(value);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <TouchableOpacity>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>
          <View style={{ height: "90%", width: "100%" }}>
            <MapView style={styles.map} />
          </View>
        </TouchableOpacity>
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
      <View style={{ backgroundColor: "red" }}>
        <Modal
          visible={modelHiddenMapStore}
          transparent={true}
          animationType="fade"
          testID="ModalPicker"
        >
          <View style={{ height: "100%" }}>
            <View testID="ModalbackgroundTouch" style={{ height: "100%" }}>
              <ScrollView scrollIndicatorInsets={{ right: 1 }}>
                <ModalStore
                  setModelHiddenAddress={setModelHiddenMapStore}
                  modelHiddenAddress={modelHiddenMapStore}
                />
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
      <View
        style={{
          position: "absolute",
          height: 40,
          width: 330,
          backgroundColor: "#FFFFFF",
          alignSelf: "center",
          marginTop: windowWidth * 0.4,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <Text style={{ width: "80%" }}></Text>
          <Pressable onPress={() => setModelHiddenMapStore(true)}>
            <IconCircle name="circle-o" size={18} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: "100%",
    backgroundColor: "white",
  },
  header: {
    height: "12%",
  },
  head: {
    height: "8%",
  },
  modelPizza: {
    height: "100%",
    width: "100%",
  },
  sizetoppingview: {
    display: "flex",
    flexDirection: "row",
    height: "10%",
    width: "100%",
  },

  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
});
