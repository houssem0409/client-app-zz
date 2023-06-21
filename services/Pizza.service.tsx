import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};
const controller = new AbortController();

const timeoutDuration = 5000;

const timeoutId = setTimeout(() => {
  controller.abort();
}, timeoutDuration);


export const getPizzaCatalogue = (): Promise<DataFromFetchType> => {
  return fetch(`${API}/Pizza/Catalogue`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  })
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch((error: Error) => {
      console.log("error api", error);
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
