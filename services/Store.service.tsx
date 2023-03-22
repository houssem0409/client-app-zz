import { API } from "../config/baseApi";

export const getAllStores = () => {
  return fetch(`${API}/all/pizza-stores`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const transferToStore = (data) => {
  console.log("data ===>", data);

  return fetch(`${API}/wallet/transfer`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};
