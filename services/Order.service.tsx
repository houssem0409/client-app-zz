import { API } from "../config/baseApi";

export const addOrder = (data: any) => {
  
    console.log(data)
    return fetch(`${API}/Order/create`, {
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