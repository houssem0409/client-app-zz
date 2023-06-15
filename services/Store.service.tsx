import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

type tranferProps = {
  senderPublicKey: string;
  senderPrivateKey: string;
  receiverPublicKey: string;
  amount: number;
  transactionId? : string;
  note? : string
};
console.log(API);

export const getAllStores = (): Promise<DataFromFetchType> => {
  return fetch(`${API}/all/pizza-stores`, {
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

export const transferToStore = (
  data: tranferProps,
  token: string

): Promise<DataFromFetchType> => {
  return fetch(`${API}/wallet/transfer`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
    .then((response: Response) => {
      return response.json();
    })
    .catch((error) => {
      console.log(error);
      return {
        success: false,
        message: "problème de connexion ! ",
        status: 500,
        content: {},
      };
    });
};
