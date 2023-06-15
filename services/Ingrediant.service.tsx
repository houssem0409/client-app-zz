import { API } from "../config/baseApi";
type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
};
console.log(API);

export const getListIngrediant = (type: string): Promise<DataFromFetchType> => {
  return fetch(`${API}/toppings/${type}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
  })
    .then((response: Response) => {
      return response.json();
    })
    .catch((error: Error) => {
      console.log(error);
      return {
        success: false,
        message: "problème de connexion ! ",
        status: 500,
        content: {},
      };
    });
};
