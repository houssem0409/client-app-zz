import * as React from "react";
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
  sellingType: Selling;
  setSellingType: any;
};
export const TodoContext = React.createContext<TodoContextType | null>(null);

const TodoProvider: React.FC<React.ReactNode> = ({ children }) => {
  const [sellingType, setSellingType] = React.useState<Selling>({
    selling: "delivery",
  });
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
    <TodoContext.Provider value={{ colors, sellingType, setSellingType }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
