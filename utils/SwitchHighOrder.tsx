import React from "react";
import { View } from "react-native";
import { AppContext, AppContextType } from "./Theme/ThemeContext";

const SwitchHighOrder = ({ WrappedComponent }: any) => {
  const { sellingType } =
    React.useContext(AppContext) as AppContextType;

  return <View>{sellingType == "pickup" ? <WrappedComponent /> : <></>}</View>;
};
export default SwitchHighOrder;
