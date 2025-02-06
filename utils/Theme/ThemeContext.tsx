import * as React from "react";
import { User } from "../mock/PizzaClientDataList";
import { user } from "../mock/IngrediantFakeData";
import { Animated, AppState } from "react-native";

export interface IColors {
  primaryColor: string;
  secondaryColor: string;
  description: string;
  status: boolean;
}

export interface Selling {
  selling: string;
}

export type AppContextType = {
  sellingType: string;
  setSellingType: React.Dispatch<React.SetStateAction<string>>;
  userData: User;
  setUserData: React.Dispatch<React.SetStateAction<User>>;
  selectedTab: string;
  setSelectedTab?: any;
  toggleValue: any;
  setToggleValue: React.Dispatch<React.SetStateAction<boolean>>;
  networkError: any;
  setNetworkError: React.Dispatch<React.SetStateAction<boolean>>;
  screenRedirection: string;
  setScreenRedirection: React.Dispatch<React.SetStateAction<string>>;
  currentStatusLocation: boolean;
  setCurrentStatusLocation: React.Dispatch<React.SetStateAction<boolean>>;
  translateX: any;
  toggleSwitch: any;
  modalSwitch: any;
  setModalSwitch: any;
  toggleSwitchInBasket: any;
  doChooseStoreAndChangeMode: any;
  orderIdToReview: any;
  setOrderIdToReview: any;
  setDisplayReview: any;
  displayReview: any;
  isBackground: boolean; // New state for tracking background status
  setIsBackground: React.Dispatch<React.SetStateAction<boolean>>; // Function to update background status
  setStatusPermission : any;
  statusPermission : any
};

const AppContextInit = {
  sellingType: "delivery",
  setSellingType: () => {},
  userData: user,
  setUserData: () => {},
  setSelectedTab: () => {},
  selectedTab: "commander",
  toggleValue: false,
  setToggleValue: () => {},
  networkError: false,
  setNetworkError: () => {},
  screenRedirection: "Home",
  setScreenRedirection: () => {},
  currentStatusLocation: false,
  setCurrentStatusLocation: () => {},
  translateX: 15,
  toggleSwitch: () => {},
  setModalSwitch: () => {},
  modalSwitch: false,
  toggleSwitchInBasket: () => {},
  doChooseStoreAndChangeMode: () => {},
  orderIdToReview: "",
  setOrderIdToReview: () => {},
  setDisplayReview: () => {},
  displayReview: false,
  isBackground: false, // Default value is false
  setIsBackground: () => {}, // Default function
  setStatusPermission : () => {},
  statusPermission: "",

};

export const AppContext = React.createContext<AppContextType | null>(AppContextInit);

const TodoProvider: React.FC<any> = ({ children }) => {
  const [toggleValue, setToggleValue] = React.useState<boolean>(false);
  const [sellingType, setSellingType] = React.useState<string>("delivery");
  const [selectedTab, setSelectedTab] = React.useState<string>("commander");
  const [modalSwitch, setModalSwitch] = React.useState<boolean>(false);
  const [orderIdToReview, setOrderIdToReview] = React.useState<any>(null);
  const [displayReview, setDisplayReview] = React.useState(false);
  const [currentStatusLocation, setCurrentStatusLocation] = React.useState<boolean>(false);
  const [networkError, setNetworkError] = React.useState<boolean>(false);
  const [screenRedirection, setScreenRedirection] = React.useState("Home");
  const [isOn, setIsOn] = React.useState(false);
  const [isBackground, setIsBackground] = React.useState<boolean>(false); // New state
  const translateX = new Animated.Value(sellingType !== "delivery" ? 15 : -15);
  const [userData, setUserData] = React.useState<User>(user);
  const [statusPermission , setStatusPermission] = React.useState<string>("")

  // Detect app state change and update background status
  React.useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === "background") {
        setIsBackground(true);
      } else if (nextAppState === "active") {
        setIsBackground(false);
      }
    };

    const appStateListener = AppState.addEventListener("change", handleAppStateChange);

    // Cleanup the listener on unmount
    return () => {
      appStateListener.remove();
    };
  }, []);

  const doChooseStoreAndChangeMode = (
    store: any,
    currentStore: any,
    setModalHiden: any,
    inBasketChoose: any
  ) => {
    try {
      store.dispatch({
        type: "storeSlice/setStore",
        payload: { currentStore: currentStore },
      });
      setIsOn(!isOn);
      Animated.spring(translateX, {
        toValue: sellingType !== "delivery" ? -15 : 15,
        useNativeDriver: true,
      }).start();
      if (sellingType === "delivery") {
        setSellingType("pickup");
        setToggleValue(!toggleValue);
      } else {
        setSellingType("delivery");
        setToggleValue(!toggleValue);
      }
      setModalHiden(false);
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  const toggleSwitch = (
    orderState: any,
    navigation: any,
    setModalSwitch?: any,
    storeSelected?: any
  ) => {
    
    if (orderState.length > 0) {
      setModalSwitch(true);
    } else {
      setIsOn(!isOn);
      Animated.spring(translateX, {
        toValue: sellingType !== "delivery" ? -15 : 15,
        useNativeDriver: true,
      }).start();
      if (sellingType === "delivery") {
        setSellingType("pickup");
        setToggleValue(!toggleValue);
        if (storeSelected) {
          navigation.navigate("Home");
        } else {
          navigation.navigate("PizzaStore");
        }
      } else {
        setSellingType("delivery");
        setToggleValue(!toggleValue);
        navigation.navigate("Home");
      }
    }
  };

  const toggleSwitchInBasket = (
    setChooseStore: any,
    setInBasketChoose: any
  ) => {
    if (sellingType === "delivery") {
      setChooseStore(true);
    } else {
      setSellingType(sellingType === "delivery" ? "pickup" : "delivery");
      setToggleValue(!toggleValue);
    }
    setInBasketChoose(true);
  };

  return (
    <AppContext.Provider
      value={{
        sellingType,
        setSellingType,
        userData,
        setUserData,
        selectedTab,
        setSelectedTab,
        toggleValue,
        setToggleValue,
        networkError,
        setNetworkError,
        screenRedirection,
        setScreenRedirection,
        currentStatusLocation,
        setCurrentStatusLocation,
        translateX,
        toggleSwitch,
        setModalSwitch,
        modalSwitch,
        toggleSwitchInBasket,
        doChooseStoreAndChangeMode,
        orderIdToReview,
        setOrderIdToReview,
        setDisplayReview,
        displayReview,
        isBackground, // Expose the background status
        setIsBackground, // Expose the setter for the background status
        statusPermission ,
        setStatusPermission
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default TodoProvider;
