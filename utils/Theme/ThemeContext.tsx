import * as React from "react";
import { User } from "../mock/PizzaClientDataList";
import { user } from "../mock/IngrediantFakeData";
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
  currentStatusLocation : boolean;
  setCurrentStatusLocation : React.Dispatch<React.SetStateAction<boolean>>;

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
};
export const AppContext = React.createContext<AppContextType | null>(
  AppContextInit
);

const TodoProvider: React.FC<any> = ({ children }) => {
  const [toggleValue, setToggleValue] = React.useState<boolean>(false);
  const [sellingType, setSellingType] = React.useState<string>("delivery");
  const [selectedTab, setSelectedTab] = React.useState<string>("commander");
  const [currentStatusLocation, setCurrentStatusLocation] = React.useState<boolean>(false);
  const [networkError, setNetworkError] = React.useState<boolean>(false);
  const [screenRedirection, setScreenRedirection] = React.useState("Home");

  const [userData, setUserData] = React.useState<User>(user);

  const handleLogin = (username, password) => {
    // Perform authentication logic here (e.g., make an API request to validate credentials)
    // if (username === 'admin' && password === 'password') {
    //   setIsLoggedIn(true);
    // }
  };

  const handleLogout = () => {
    // setIsLoggedIn(false);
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
        setCurrentStatusLocation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default TodoProvider;
