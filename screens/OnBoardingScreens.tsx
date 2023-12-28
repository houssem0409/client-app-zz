import React from "react";
import { View, StyleSheet } from "react-native";
import { NavigationContext } from "@react-navigation/native";
import { useSelector } from "react-redux";
import Swiper from "react-native-swiper";
import { AppContext, AppContextType } from "../utils/Theme/ThemeContext";
import FirstOnBoarding from "../components/FirstOnBoarding";
import SecondOnBoarding from "../components/SecondOnBoarding";
import ThirdOnBoarding from "../components/ThirdOnBoarding";
import LastOnBoarding from "../components/LastOnBoarding";

function OnBoardingScreens(): React.ReactElement {
  const navigation: any = React.useContext(NavigationContext);
  const completed = useSelector(
    (state: Storage) => state?.entities?.completedProfileSlice?.completed
  );
  const { currentStatusLocation } = React.useContext(
    AppContext
  ) as AppContextType;

  const doSkip = () => {
    if (!currentStatusLocation) {
      navigation.navigate("Autorisation");
    } else if (!completed) {
      navigation.navigate("Register");
    } else {
      navigation.navigate("DrawerNavigation", { screen: "Home" });
    }
  };

  return (
    <View style={styles.container}>
      <Swiper
        activeDotColor="green"
        loop={false}
        activeDot={<View style={styles.stepperStyle}></View>}
      >
        <FirstOnBoarding doSkip={doSkip} />
        <SecondOnBoarding doSkip={doSkip} />
        <ThirdOnBoarding doSkip={doSkip} />
        <LastOnBoarding doSkip={doSkip} />
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  stepperStyle: {
    height: 10,
    width: 40,
    backgroundColor: "green",
    borderRadius: 20,
  },
});

export default OnBoardingScreens;
