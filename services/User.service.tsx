import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

const timeoutDuration = 50000; // Timeout duration in milliseconds

const createFetchRequest = (
  url: string,
  method: string,
  token?: string,
  body?: any
) => {
  const controller = new AbortController();
  const { signal } = controller;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutDuration);

  const headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const request: RequestInit = {
    method,
    headers,
    signal,
  };

  if (body) {
    request.body = JSON.stringify(body);
  }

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

export const postPhoneNumber = (data: object): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/sendOtpSms`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const verifCode = (data: object): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/validateOtp`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getAddresses = (
  phoneNumber: any,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/${phoneNumber}/Adresses`,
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

export const addAddress = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/Adress`,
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

export const deleteAddress = (
  id: string,
  phone: string,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/Adress/${phone}/${id}`,
    "DELETE",
    token
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const updateAddress = (
  id: string,
  phone: object,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/Adresses/${id}`,
    "PATCH",
    token,
    phone
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const addInfoProfile = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/Profile`,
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

export const getProfileInfo = (
  phoneNumber: string,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/${phoneNumber}`,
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

export const getSolde = (
  data: object,
  token: string,
  setNetworkError
): Promise<DataFromFetchType> => {
  
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/wallet/sold`,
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

export const getNotification = (data: object): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/notifications`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const registerToNotifications = (
  data: object
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/notification-tokens`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const validateOtpWithDeviceToken = (
  data: object
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/validateOtpWithDeviceToken`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getProfile = (phoneNumber: any): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Client/${phoneNumber}`,
    "GET",
    undefined,
    {}
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);

      return response.json();
    })
    .catch(handleFetchError);
};

export const deleteAccount = (
  body: any,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Account/delete`,
    "DELETE",
    token,
    body
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getQteReview = (
  country: any,
  orderId : any,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/order-ratings?country=${country}&orderId=${orderId}`,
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
export const submitReview = (
  orderId: any,
  bodyData: any,
  token: string
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/order-ratings/${orderId}`,
    "PATCH",
    token,
    bodyData
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};


export const postRechargeRequest = (data: object): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/recharge-requests`,
    "POST",
    undefined,
    data
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};
