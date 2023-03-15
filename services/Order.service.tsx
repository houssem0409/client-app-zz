import { API } from "../config/baseApi";

export const addOrder = (data: any, token: any) => {
  console.log("token ===>",token);
  
  return fetch(`http://192.168.1.57:3001/Order/create`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrders = (phoneNumber: any, token: any) => {
  return fetch(`http://192.168.1.57:3001/Orders/Client/${phoneNumber}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getOrderById = (id: any , token : any) => {
  return fetch(`http://192.168.1.57:3001/Order/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,

    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getOrderHistoryById = (id: any , token : any) => {
  return fetch(`http://192.168.1.57:3001/OrderStatusHistory/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,

    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getOrderByLimit = (phoneNumber: any , limit : any , page : any , token : any) => {
  console.log("page , " , page , limit);
  
  return fetch(`http://192.168.1.57:3001/Orders/Client/${phoneNumber}/${limit}/${page}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,

    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getOrderDeliveredByLimit = (phoneNumber: any , limit : any , page : any , token : any) => {
  console.log("page , " , page , limit);
  
  return fetch(`http://192.168.1.57:3001/Orders/Client/${phoneNumber}/delivered/${limit}/${page}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,

    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const getOrderNotAssignedByLimit = (phoneNumber: any , limit : any , page : any , token : any) => {
  console.log("page not assigned, " , page , limit);
  
  return fetch(`http://192.168.1.57:3001/Orders/Client/${phoneNumber}/notassigned/${limit}/${page}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,

    },
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

