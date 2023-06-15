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
const timeoutDuration = 2000; // Timeout of 5 seconds

// Start the timeout
const timeoutId = setTimeout(() => {
  // Abort the Fetch request when the timeout expires
  controller.abort();
}, timeoutDuration);

export const addOrder = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Order/create`, {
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
    .catch((error: Error) => {
      console.log("errroooooooooooo", error);
      return {
        success: false,
        message: "problème de connexion ! ",
        status: 500,
        content: {},
      };
    });
};
console.log(API);



export const addOrderWithPayement = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Order/createWithTransaction`, {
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
    .catch((error: Error) => {
      console.log("errroooooooooooo", error);
      return {
        success: false,
        message: "problème de connexion ! ",
        status: 500,
        content: {},
      };
    });
};

export const getOrders = (
  phoneNumber: string,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Orders/Client/${phoneNumber}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrderById = (
  id: string,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Order/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrderHistoryById = (
  id: string,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/OrderStatusHistory/${id}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrderByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Orders/Client/${phoneNumber}/${limit}/${page}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrderDeliveredByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Orders/Client/${phoneNumber}/history/${limit}/${page}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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

export const getOrderNotAssignedByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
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

export const cancelOrderStatus = (
  data: object,
  token: string,
  id: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Order/${id}/update-status`, {
    method: "PATCH",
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

export const cancelOrderRefund = (
  token: string,
  id: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Wallet/${id}/refund`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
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
