import * as React from "react";
import { User } from "../mock/PizzaClientDataList";
import {user} from "../mock/IngrediantFakeData"
export interface IColors {
  primaryColor: string;
  secondaryColor: string;
  description: string;
  status: boolean;
}

export interface Selling {
  selling: string;
}
export type TodoContextType = {
  colors: IColors[];
  sellingType: string;
  setSellingType: any;
  userData : User ,
  setUserData : React.Dispatch<React.SetStateAction<User>>
  selectedTab : string,
  setSelectedTab : any,
  toggleValue : any,
  setToggleValue : any
};
export const TodoContext = React.createContext<TodoContextType | null>(null);

const TodoProvider: React.FC<any> = ( {children} ) => {
  const [toggleValue , setToggleValue] = React.useState<boolean>(false)
  const [sellingType, setSellingType] = React.useState<string>("delivery");
  const [selectedTab, setSelectedTab] = React.useState<string>("commander");
  const [userData , setUserData] = React.useState<User>(user)
  const [colors, setColors] = React.useState<IColors[]>([
    {
      primaryColor: "1",
      secondaryColor: "post 1",
      description: "this is a description",
      status: false,
    },
    {
      primaryColor: "2",
      secondaryColor: "post 2",
      description: "this is a description",
      status: true,
    },
  ]);

  return (
    <TodoContext.Provider value={{ colors, sellingType, setSellingType , userData , setUserData , selectedTab , setSelectedTab , toggleValue , setToggleValue }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
