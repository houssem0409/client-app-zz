import React from "react";
import {
  Text,
  StyleSheet,
  View,
  Pressable,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import { themeColors } from "../../utils/Theme/Colors";
import IconClose from "react-native-vector-icons/AntDesign";

const ModalFavorite = ({ setModelHiddenAddress, modalFavoriteHidden }: any) => {
  return (
    <View
      testID="ModalbackgroundTouch"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <View style={[styles.container]}>
        <View style={{ alignSelf: "flex-end", marginBottom: 15 }}>
          <Pressable onPress={() => setModelHiddenAddress(false)}>
            <Text>Fermer</Text>
          </Pressable>
        </View>
        <View style={{ height: "55%", marginTop: 5 }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{ marginBottom: 10 }}>
              <Pressable style={styles.favoritePizzaWrapper}>
                <View
                  testID="pizza-fav-title-test-id"
                  style={styles.PizzaTitle}
                >
                  <View style={{ width: "90%", flexDirection: "row" }}>
                    <Icon name="star" size={18} />
                    <Text style={styles.textPizzaTitle}>myPizza1</Text>
                  </View>
                  <Pressable style={{ width: "10%" }}>
                    <IconClose name="closecircleo" size={22} />
                  </Pressable>
                </View>
                <View
                  testID="pizza-description-test-id"
                  style={styles.PizzaDetailsView}
                >
                  <View>
                    <Text style={styles.pizzaQuantity}>1 X Pizza 28 cm</Text>
                    <Text>
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope{" "}
                    </Text>
                  </View>
                  <Text style={styles.pizzaPrice}>16.200</Text>
                </View>
              </Pressable>
            </View>

            <View style={{ marginBottom: 10 }}>
              <Pressable style={styles.favoritePizzaWrapper}>
                <View
                  testID="pizza-fav-title-test-id"
                  style={styles.PizzaTitle}
                >
                  <View style={{ width: "90%", flexDirection: "row" }}>
                    <Icon name="star" size={18} />
                    <Text style={styles.textPizzaTitle}>myPizza1</Text>
                  </View>
                  <Pressable style={{ width: "10%" }}>
                    <IconClose name="closecircleo" size={22} />
                  </Pressable>
                </View>
                <View
                  testID="pizza-description-test-id"
                  style={styles.PizzaDetailsView}
                >
                  <View>
                    <Text style={styles.pizzaQuantity}>1 X Pizza 28 cm</Text>
                    <Text>
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope{" "}
                    </Text>
                  </View>
                  <Text style={styles.pizzaPrice}>16.200</Text>
                </View>
              </Pressable>
            </View>
            <View style={{ marginBottom: 10 }}>
              <Pressable style={styles.favoritePizzaWrapper}>
                <View
                  testID="pizza-fav-title-test-id"
                  style={styles.PizzaTitle}
                >
                  <View style={{ width: "90%", flexDirection: "row" }}>
                    <Icon name="star" size={18} />
                    <Text style={styles.textPizzaTitle}>myPizza1</Text>
                  </View>
                  <Pressable style={{ width: "10%" }}>
                    <IconClose name="closecircleo" size={22} />
                  </Pressable>
                </View>
                <View
                  testID="pizza-description-test-id"
                  style={styles.PizzaDetailsView}
                >
                  <View>
                    <Text style={styles.pizzaQuantity}>1 X Pizza 28 cm</Text>
                    <Text>
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope{" "}
                    </Text>
                  </View>
                  <Text style={styles.pizzaPrice}>16.200</Text>
                </View>
              </Pressable>
            </View>

            <View style={{ marginBottom: 10 }}>
              <Pressable style={styles.favoritePizzaWrapper}>
                <View
                  testID="pizza-fav-title-test-id"
                  style={styles.PizzaTitle}
                >
                  <View style={{ width: "90%", flexDirection: "row" }}>
                    <Icon name="star" size={18} />
                    <Text style={styles.textPizzaTitle}>myPizza1</Text>
                  </View>
                  <Pressable style={{ width: "10%" }}>
                    <IconClose name="closecircleo" size={22} />
                  </Pressable>
                </View>
                <View
                  testID="pizza-description-test-id"
                  style={styles.PizzaDetailsView}
                >
                  <View>
                    <Text style={styles.pizzaQuantity}>1 X Pizza 28 cm</Text>
                    <Text>
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope , Thon , Pepperoni , Scalope ,
                      Thon , Pepperoni , Scalope{" "}
                    </Text>
                  </View>
                  <Text style={styles.pizzaPrice}>16.200</Text>
                </View>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    marginTop: "40%",
    width: "98%",
    justifyContent: "flex-start",
    alignSelf: "center",
    height: "90%",
    borderRadius: 15,
    borderStyle: "solid",
    borderColor: themeColors.TextColor,
    backgroundColor: "white",
    padding: 10,
  },
  map: {
    height: "100%",
    width: "100%",
    borderRadius: 16,
  },
  mapWrapper: {
    height: "60%",
    width: "90%",
    alignSelf: "center",
    borderRadius: 16,
    backgroundColor: "pink",
  },
  favoritePizzaWrapper: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: themeColors.favoriteCardColor,
    justifyContent: "space-evenly",
    borderRadius: 9,
    borderColor: themeColors.primaryColor,
    borderWidth: 2,
  },
  PizzaTitle: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginLeft: 8,
  },
  textPizzaTitle: { fontSize: 18, fontWeight: "500" },
  PizzaDetailsView: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    width: "80%",
  },
  pizzaQuantity: { fontWeight: "700", fontSize: 18 },
  pizzaPrice: { fontWeight: "700", fontSize: 18 },
});
export default ModalFavorite;
