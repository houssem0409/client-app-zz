import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import {
  NavigationContainer,
  ThemeProvider,
  useNavigation,
} from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigation";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DrawerNavigation from "./navigation/DrawerNavigation";
import * as React from "react";
import { Button } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import RegisterScreen from "./screens/RegisterScreen";
import { HomeScreen } from "./screens/HomeScreen";
import TodoProvider, { TodoContext } from "./utils/Theme/ThemeContext";
const Drawer = createDrawerNavigator();

/**revert chqnges */
export default function App() {
  return (
    <>
      <StatusBar backgroundColor="white" />
      <TodoProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </TodoProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

// import { useEffect, useState } from "react";
// import React from "react";
// import { StyleSheet } from "react-native";
// import { Provider } from "react-redux";
// import { NavigationContainer, useNavigation } from "@react-navigation/native";

// import store from "./redux/store";
// import { HomeScreen } from "./screens/HomeScreen";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import RegisterScreen from "./screens/RegisterScreen";
// import LoginScreen from "./screens/LoginScreen";
// import AppNavigator  from "./navigation/AppNavigation";

// export default function App() {
//   return (
//     <Provider store={store}>
//       <NavigationContainer>
//         <AppNavigator />
//       </NavigationContainer>
//     </Provider>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   tasksWrapper: {
//     paddingTop: 80,
//     paddingHorizontal: 20,
//   },
//   sectionTitle: {
//     fontSize: 24,
//     fontWeight: "bold",
//   },
//   items: {
//     marginTop: 30,
//   },
//   writeTaskWrapper: {
//     position: "absolute",
//     bottom: 60,
//     width: "100%",
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//   },
//   input: {
//     paddingVertical: 15,
//     paddingHorizontal: 15,
//     backgroundColor: "#FFF",
//     borderRadius: 60,
//     borderColor: "#C0C0C0",
//     borderWidth: 1,
//     width: 250,
//   },
//   addWrapper: {
//     width: 60,
//     height: 60,
//     backgroundColor: "#FFF",
//     borderRadius: 60,
//     justifyContent: "center",
//     alignItems: "center",
//     borderColor: "#C0C0C0",
//     borderWidth: 1,
//   },
//   addText: {
//     fontSize: 30,
//   },
// });
