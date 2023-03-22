import { API } from "../config/baseApi";
import { listIngrediants } from "../utils/mock/IngrediantFakeData";

export const getIngrediants = () => {
  return fetch(`http://localhost:3001`, {
    method: "GET",
  })
    .then((response) => {
      return listIngrediants;
    })
    .catch((err) => {
      return listIngrediants;
    });
};

export const getListIngrediant = (type: any) => {
  return fetch(`${API}/toppings/${type}`, {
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
