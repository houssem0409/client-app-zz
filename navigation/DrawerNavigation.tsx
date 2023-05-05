// import "react-native-gesture-handler";

// import * as React from "react";
// import { Image } from "react-native";

// import { createDrawerNavigator } from "@react-navigation/drawer";
// import IconHome from "react-native-vector-icons/Octicons";
// import IconCustom from "react-native-vector-icons/Ionicons";
// import { CommandesScreen } from "../screens/CommandesScreen";
// import TabNavigation from "./TabNavigation";
// import { getSolde } from "../services/User.service";
// import deleteFromSecureStorage from "../utils/secure-storage/deleteFromSecureStorage";
// import { SafeAreaView, StyleSheet } from "react-native";
// import { useSelector, useStore } from "react-redux";
// import { Store } from "redux";
// import {
//   DrawerContentScrollView,
//   DrawerItemList,
//   DrawerItem,
// } from "@react-navigation/drawer";
// import getFromSecureStorage from "../utils/secure-storage/getFromSecureStorage";
// import { onSocketDisconnect } from "../utils/socket/socketEvents";
// import { RootCommandeCycle, RootWallet } from "./InnerStackNavigation";
// import { getPizzaBySize } from "../services/Pizza.service";
// import Pizza from "../utils/interfaces/Pizza";
// import Icon from "react-native-vector-icons/AntDesign";
// import IconCommande from "react-native-vector-icons/MaterialCommunityIcons";
// import IconSettings from "react-native-vector-icons/MaterialIcons";
// import IconDisconnect from "react-native-vector-icons/SimpleLineIcons";
// import IconConnect from "react-native-vector-icons/Entypo";

// const Drawer = createDrawerNavigator();

// function DrawerNavigation({ navigation }: any) {
//   const store = useStore() as Store;

//   const gettWalletSolde = async () => {
//     const publicKey = await getFromSecureStorage("publicKey");
//     const token = await getFromSecureStorage("token");
//     getSolde({ publicKey: publicKey }, token)
//       .then((response) => {
//         if (response.success) {
//           const sold = response.content.sold;

//           try {
//             store.dispatch({
//               type: "walletSlice/setSolde",
//               payload: sold,
//             });
//           } catch (error) {
//             console.log("errorrrr --------------", error);
//           }
//         }
//       })
//       .catch((error) => {
//         console.log(error.message);
//       });
//   };

//   React.useEffect(() => {
//     gettWalletSolde();
//   }, []);

//   const CustomSidebarMenu = (props: any) => {
//     const [pizzaStart, setPizzaStart] = React.useState<Pizza>();

//     const getPizzaStart = () => {
//       getPizzaBySize("PZZ_Start", "Medium").then((response) => {
//         if (!response.status) {
//           console.log(response.message);
//         } else {
//           setPizzaStart(response.content.pizzas);
//         }
//       });
//     };

//     React.useEffect(() => {
//       getPizzaStart();
//     }, []);

//     const disconnectClick = async () => {
//       await deleteFromSecureStorage("token");
//       await deleteFromSecureStorage("publicKey");
//       await deleteFromSecureStorage("privateKey");
//       await deleteFromSecureStorage("accountStatus");
//       await deleteFromSecureStorage("phoneNumber");
//       try {
//         const selected = {};
//         store.dispatch({
//           type: "addressSlice/setAddress",
//           payload: {
//             selected,
//           },
//         });
//       } catch (error) {
//         console.log("error redux store", error);
//       }
//       try {
//         store.dispatch({
//           type: "walletSlice/setSolde",
//           payload: 0,
//         });
//       } catch (error) {
//         console.log("errorrrr --------------", error);
//       }
//       try {
//         store.dispatch({
//           type: "accountStatusSlice/setStatus",
//           payload: { status: "" },
//         });
//       } catch (error) {
//         console.log("errorrrr ------------------------------------", error);
//       }

//       onSocketDisconnect();
//       navigation.navigate("Login");
//     };

//     const PizzaStartAction = () => {
//       if (typeof pizzaStart == "object") {
//         try {
//           store.dispatch({
//             type: "basketSlice/delete",
//           });
//         } catch (error) {
//           console.log("error redux store", error);
//         }
//         try {
//           const objCopy = { ...pizzaStart };
//           objCopy.quantity = 1;
//           store.dispatch({
//             type: "basketSlice/add",
//             payload: { selectedPizza: objCopy },
//           });
//           navigation.navigate("RootPizzaCycle", { screen: "PizzaSize" });
//         } catch (error) {
//           console.log("error redux store", error);
//         }
//       }
//     };

//     const stateStatus = useSelector(
//       (state: Storage) => state.entities.accountStatusSlice.status
//     );
//     return (
//       <SafeAreaView style={{ flex: 1 }}>
//         {/*Top Large Image */}
//         <Image
//           source={require("./../assets/PizzaFactoryLogo.png")}
//           style={styles.Logo}
//         />
//         <DrawerContentScrollView {...props}>
//           <DrawerItemList {...props} />
//           <DrawerItem
//             label="Personnaliser"
//             activeBackgroundColor="red"
//             icon={({ color, size }) => <IconCustom name="pizza" size={size} />}
//             allowFontScaling={true}
//             onPress={() => PizzaStartAction()}
//           />
//           <DrawerItem
//             label="Panier"
//             icon={({ color, size }) => (
//               <IconCommande name="basket" size={size} color="black" />
//             )}
//             allowFontScaling={true}
//             onPress={() => {
//               navigation.navigate("RootTabPanierCycleHome", {
//                 screen: "PanierHome",
//               });
//             }}
//           />
//           {Boolean(stateStatus) ? (
//             <DrawerItem
//               label="Paramètres"
//               icon={({ color, size }) => (
//                 <IconSettings name="settings" size={size} color="black" />
//               )}
//               allowFontScaling={true}
//               onPress={() => {
//                 Boolean(stateStatus) ? navigation.navigate("Profile") : null;
//               }}
//             />
//           ) : null}
//           {stateStatus.toUpperCase() == "VALID" ||
//           stateStatus.toUpperCase() == "BLOCKED" ? (
//             <DrawerItem
//               label="Déconnexion"
//               icon={({ color, size }) => (
//                 <IconDisconnect name="logout" size={size} color="black" />
//               )}
//               allowFontScaling={true}
//               onPress={() => disconnectClick()}
//             />
//           ) : (
//             <DrawerItem
//               label="Connecter"
//               allowFontScaling={true}
//               onPress={() => {
//                 navigation.navigate("Login");
//               }}
//               icon={({ color, size }) => (
//                 <IconConnect name="login" size={size} color="black" />
//               )}
//             />
//           )}
//         </DrawerContentScrollView>
//       </SafeAreaView>
//     );
//   };

//   const status = useSelector(
//     (state: Storage) => state.entities.accountStatusSlice.status
//   );

//   return (
//     <Drawer.Navigator
//       screenOptions={{ headerShown: false }}
//       drawerContent={(props) => <CustomSidebarMenu {...props} />}
//     >
//       <Drawer.Screen
//         name="tabnav"
//         options={{
//           drawerLabel: "Acceuil",
//           drawerActiveTintColor: "black",
//           drawerIcon: ({ focused, size }) => (
//             <IconHome
//               name="home"
//               size={24}
//               color={focused ? "black" : "black"}
//             />
//           ),
//           drawerActiveBackgroundColor: "#FEBF3F",
//         }}
//         component={TabNavigation}
//       />
//       {status.toUpperCase() == "VALID" || status.toUpperCase() == "BLOCKED" ? (
//         <Drawer.Screen
//           name="Commandes"
//           options={{
//             drawerLabel: "Commandes",
//             drawerActiveTintColor: "black",

//             drawerIcon: ({ focused, size }) => (
//               <IconCommande
//                 name="clipboard-text-clock"
//                 size={24}
//                 color={focused ? "black" : "black"}
//               />
//             ),
//             drawerActiveBackgroundColor: "#FEBF3F",
//           }}
//           component={RootCommandeCycle}
//         />
//       ) : null}

//       {status.toUpperCase() == "VALID" || status.toUpperCase() == "BLOCKED" ? (
//         <Drawer.Screen
//           name="RootWallet"
//           options={{
//             drawerLabel: "Wallet",
//             drawerActiveTintColor: "black",

//             drawerIcon: ({ focused, size }) => (
//               <Image
//                 style={{ height: "60%", width: "8%", resizeMode: "contain" }}
//                 source={require("./../assets/noun-wallet-icon.png")}
//               />
//             ),
//             drawerActiveBackgroundColor: "#FEBF3F",
//           }}
//           component={RootWallet}
//         />
//       ) : null}
//     </Drawer.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   sideMenuProfileIcon: {
//     resizeMode: "center",
//     width: 100,
//     height: 100,
//     borderRadius: 100 / 2,
//     alignSelf: "center",
//   },
//   iconStyle: {
//     width: 15,
//     height: 15,
//     marginHorizontal: 5,
//   },
//   customItem: {
//     padding: 16,
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   Logo: {
//     justifyContent: "center",
//     alignSelf: "center",
//     height: 120,
//     width: 120,
//     resizeMode: "contain",
//   },
// });

// export default DrawerNavigation;
