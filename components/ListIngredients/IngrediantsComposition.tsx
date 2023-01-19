import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Button,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import {
  Formik,
  FormikHelpers,
  FormikProps,
  Form,
  Field,
  FieldProps,
} from "formik";
import Icon from "react-native-vector-icons/AntDesign";
import { themeColors } from "../../utils/Theme/Colors";
import { TodoContext, TodoContextType } from "../../utils/Theme/ThemeContext";

const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "pouple",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "permijano",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
    title: "poivre",
  },
  {
    id: "58694a0f-3da1-471f-bd96-554545457",
    title: "scalope",
  },
  {
    id: "54440108694a0f-3da1-471f-bd96-554545457",
    title: "Rapé",
  },

];

const IngrediantsComposition = () => {
  const { colors, setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;
  const renderItem = ({ item }: any) => {
    return <Item item={item} />;
  };
  const Item = ({ item }: any) => {
    return (
      <View
        style={{
          height: 30,
          backgroundColor: sellingType == "delivery" ?  themeColors.primaryColor : themeColors.primaryViolet,
          justifyContent: "center",
          borderRadius: 24,
          alignItems: "center",
          padding: 5,
          margin: 5,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: "700",
            textAlign: "center",
            justifyContent: "center",
          }}
        >
          2 X {item?.title}{" "}
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.ingrediantComposition}>
      <View
        style={{
          width: "80%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          alignSelf: "center",
        }}
      >
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={{ flex: 1, justifyContent: "center" }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    width: "100%",
  },
  ingrediantComposition: {
    width: "100%",
    height: "15%",
    justifyContent: "flex-end",
  },
});
export default IngrediantsComposition;
