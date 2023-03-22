import { API } from "../config/baseApi";

export const addOrder = (data: any, token: any) => {
  return fetch(`${API}/Order/create`, {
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
    .catch((error) => {
      console.log("errroooooooooooo",error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrders = (phoneNumber: any, token: any) => {
  return fetch(`${API}/Orders/Client/${phoneNumber}`, {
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
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrderById = (id: any, token: any) => {
  return fetch(`${API}/Order/${id}`, {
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
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrderHistoryById = (id: any, token: any) => {
  return fetch(`${API}/OrderStatusHistory/${id}`, {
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
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrderByLimit = (
  phoneNumber: any,
  limit: any,
  page: any,
  token: any
) => {
  return fetch(`${API}/Orders/Client/${phoneNumber}/${limit}/${page}`, {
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
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrderDeliveredByLimit = (
  phoneNumber: any,
  limit: any,
  page: any,
  token: any
) => {
  return fetch(`${API}/Orders/Client/${phoneNumber}/history/${limit}/${page}`, {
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
    .catch((error) => {
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getOrderNotAssignedByLimit = (
  phoneNumber: any,
  limit: any,
  page: any,
  token: any
) => {
  return fetch(
    `${API}/Orders/Client/${phoneNumber}/onTheWay/${limit}/${page}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  )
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
