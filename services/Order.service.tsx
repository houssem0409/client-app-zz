import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

const timeoutDuration = 120000; // Timeout duration in milliseconds

const createFetchRequest = (
  url: string,
  method: string,
  token: string,
  data?: object
) => {
  const controller = new AbortController();
  const { signal } = controller;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutDuration);

  const headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const request: RequestInit = {
    method,
    headers,
    signal,
    body: data ? JSON.stringify(data) : undefined,
  };

  return { url, request, timeoutId };
};

const handleFetchError = (error: any): DataFromFetchType => {
  clearTimeout(error.timeoutId);

  if (error.name === "AbortError") {
    return {
      success: false,
      message: "Request timed out",
      status: 500,
      content: {},
    };
  } else {
    console.log(error);
    return {
      success: false,
      message: "Problème de connexion !",
      status: 500,
      content: {},
    };
  }
};

export const addOrder = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Order/create`,
    "POST",
    token,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const addOrderWithPayement = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Order/createWithTransaction`,
    "POST",
    token,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrders = (
  phoneNumber: string,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Orders/Client/${phoneNumber}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrderById = (
  id: string,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Order/${id}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrderHistoryById = (
  id: string,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/OrderStatusHistory/${id}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrderByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Orders/Client/${phoneNumber}/${limit}/${page}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrderDeliveredByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Orders/Client/${phoneNumber}/history/${limit}/${page}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getOrderNotAssignedByLimit = (
  phoneNumber: string,
  limit: number,
  page: number,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Orders/Client/${phoneNumber}/onTheWay/${limit}/${page}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const cancelOrderStatus = (
  data: object,
  token: string,
  id: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Order/${id}/update-status`,
    "PATCH",
    token,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const cancelOrderRefund = (
  token: string,
  id: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Wallet/${id}/refund`,
    "POST",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const createPaymentIntent = (
  bodyData: any
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/payment-intent`,
    "POST",
    undefined,
    bodyData
  );

  return fetch(url, request)
    .then(async (response: Response) => {
      clearTimeout(timeoutId);
      const data = await response.json();
      return {
        success: response.ok,
        message: response.ok
          ? "PaymentIntent created successfully"
          : data.message || "Error",
        status: response.status,
        content: data,
      };
    })
    .catch(handleFetchError);
};
export const checkFirstOrder = (
  token: string,
  phoneNumber: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Order/check-first-order/${phoneNumber}`,
    "GET",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};
