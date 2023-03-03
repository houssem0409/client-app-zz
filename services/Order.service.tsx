import { API } from "../config/baseApi";

export const addOrder = (data: any) => {
  
    console.log(data)
    return fetch(`http://192.168.1.56:3001/Order/create`, {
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
      .catch((err) => {
        console.log(err.message);
      });
  };

  export const getOrders = (phoneNumber: any) => {
    console.log("/Orders/Client/{phoneNumber}", phoneNumber);
    
    return fetch(`http://192.168.1.56:3001/Orders/Client/${phoneNumber}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((response) => {        
        return response.json();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  
