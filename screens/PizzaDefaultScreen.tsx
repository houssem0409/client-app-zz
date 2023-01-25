import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,  
  Pressable,
  FlatList,
  ScrollView,
  Modal,
} from "react-native";
import IconAnt from "react-native-vector-icons/AntDesign";
import HomeHead from "../components/headers/HomeHead";
import HomeHeader from "../components/headers/HomeHeader";
import { Dimensions } from "react-native";
import DefaultPizza from "../components/PizzaCards/DefaultPizza";
import DefaultPizzaCommande from "../components/PizzaCards/DefaultPizzaCommande";
import { NavigationContext } from "@react-navigation/native";
import ModalEditAddress from "../components/modals/ModalEditAddress";
import { TodoContext, TodoContextType } from "../utils/Theme/ThemeContext";
import { themeColors } from "../utils/Theme/Colors";
import AppButton from "../components/Buttons/AppButton";
import Footer from "../components/footer/Footer";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "pizza thon",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "pizza salami",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "pizza margeritte",
  },
  {
    id: "58694a0f-3da1-471f-bd96-554545457",
    title: "pizza speciale",
  },
  {
    id: "5558694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
  {
    id: "5118694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
  {
    id: "5500694a0f-3da1-471f-bd96-554545457",
    title: "pizza fruit de mer",
  },
];
export const PizzaDefaultScreen = () => {
  const [state, setState] = useState("size");
  const [pizzaPriceSize, setPizzaPriceSize] = useState({ size: 20, price: 4 });
  const [modalhidden, setModalHidden] = useState(false);
  const [prepare, setPrepare] = useState(false);
  const [modelHiddenAddress, setModelHiddenAddress] = useState(false);
  const { setSellingType, sellingType , selectedTab , setSelectedTab} = React.useContext(
    TodoContext
  ) as TodoContextType;

  const navigation: any = React.useContext(NavigationContext);

  useEffect(() => {
    setSelectedTab("commander")
    console.log("uuuuuuuuuuu");
    
}, [])
  console.log("sellingType ==>", sellingType);

  const renderItem = ({ item }: any) => {
    return (
      <View>
        <Item item={item} />
      </View>
    );
  };
  const Item = ({ item }: any) => {
    return (
      <Pressable onPress={() => setModalHidden(true)}>
        <View
          style={[ sellingType == "delivery" ? {            backgroundColor: themeColors.secondaryColor,
          } : { backgroundColor : themeColors.secondaryViolet},{
            height: 140,
            width: 170,

            justifyContent: "center",
            borderRadius: 5,
            alignItems: "center",
            padding: 10,
            margin: 5,
          }]}
        >
          <DefaultPizza/>
        </View>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "700",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          {item?.title}{" "}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.container]}>
        <View style={{height : "90%" }}>
          <View style={styles.header}>
            <HomeHeader props={pizzaPriceSize} />
          </View>
          <View style={styles.head}>
            <HomeHead
              setModelHiddenAddress={setModelHiddenAddress}
              modelHiddenAddress={modelHiddenAddress}
            />
          </View>

          <View style={{ height: "65%" , justifyContent : "center" }}>
            <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled={true} style={{ width: "100%" }}>
              <View style={{ justifyContent: "center", alignSelf: "center" }}>
                <ScrollView horizontal={true} style={{ width: "100%" }}>
                  <FlatList
                    data={DATA}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={{
                      flex: 1,
                      justifyContent: "center",
                    }}
                  />
                </ScrollView>
              </View>
            </ScrollView>
          </View>
          <View style={{height : "25%" , width : "100%" , justifyContent : "flex-start" }}>
            <View style={{height : "30%" , width : "100%" }}>

          <AppButton
              onPress={() => navigation.navigate("PizzaSize")}
              title={"start" }
              textColor={themeColors.TextColor}
              fontSize={20}
              fontWeigth={700}
              style={[ sellingType == "delivery" ? {backgroundColor : themeColors.primaryColor} : {backgroundColor : themeColors.primaryViolet}, styles.startBtn]}
              width="49%"
            />
            </View>
       
          </View>
           
        </View>
             <View style={{height : "10%" , width : "100%"}}>
                
             <Footer setSelectedTab={setSelectedTab}/>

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
    width : "100%"
  },
  header: {
    height: "12%",
  },
  head: {
    height: "10%",
  },
  startBtn: {
    height: "80%",
    width: "70%",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 8,
    borderStyle: "solid",
    borderWidth: 2,
    borderColor: themeColors.TextColor,
    alignItems : "center"
  },
});
