import React from "react";
import { View } from "react-native";
import { TodoContext, TodoContextType } from "./Theme/ThemeContext";

const SwitchHighOrder = ({ WrappedComponent, type }: any) => {
  const { setSellingType, sellingType, selectedTab, setSelectedTab } =
    React.useContext(TodoContext) as TodoContextType;

  return <View>{sellingType == "pickup" ? <WrappedComponent /> : <></>}</View>;
};
export default SwitchHighOrder;
