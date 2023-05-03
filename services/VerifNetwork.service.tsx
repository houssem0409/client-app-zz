

import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

export const getVerifNetwork = (): Promise<DataFromFetchType> => {
  console.log("tyesss");
  
    return fetch(`${API}/Pizza/Catalogue`, {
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
        console.log("niiii");

        console.log(error);
        return {
          success: false,
          message: "problème de connexion ! ",
          status: 500,
          content: {},
        };
      });
  };