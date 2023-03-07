
import { API } from "../config/baseApi";
import { listIngrediants } from "../utils/mock/IngrediantFakeData";

export const getIngrediants = () => {
    return fetch(`http://localhost:3001`, {
        method: "GET" ,
      
        
    })
    .then(response => {
        return listIngrediants 
    })
    .catch(err => {
        return listIngrediants 
    })

}


export const getListIngrediant = (type : any) => {
    return fetch(`http://192.168.1.57:3001/toppings/${type}`, {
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
      .catch((err) => {
        console.log(err.message);
      });
  };
  

