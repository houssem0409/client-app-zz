import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};
// Create an AbortController instance
const controller = new AbortController();
const { signal } = controller;

// Set a timeout duration
const timeoutDuration = 5000; // Timeout of 5 seconds

// Start the timeout
const timeoutId = setTimeout(() => {
  // Abort the Fetch request when the timeout expires
  controller.abort();
}, timeoutDuration);


export const getPizzaCatalogue = (): Promise<DataFromFetchType> => {
    return fetch(`${API}/Pizza/Catalogue`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        // Authorization: `Bearer ${token}`
      },
    })
      .then((response: Response) => {
        clearTimeout(timeoutId)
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
  
  export const getPizzaBySize = (
    name: string,
    size: string
  ): Promise<DataFromFetchType> => {
    return fetch(`${API}/Pizza/${name}/${size}`, {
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