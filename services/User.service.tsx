import { user } from "../utils/mock/IngrediantFakeData";
import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

export const postPhoneNumber = (data: object): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/sendOtpSms`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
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

export const verifCode = (data: object): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/validateOtp`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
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
export const getAddresses = (
  phoneNumber: any,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/${phoneNumber}/Adresses`, {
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

export const addAddress = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/Adress`, {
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
      console.log(error);
      return {
        success: false,
        message: "problème de connexion ! ",
        status: 500,
        content: {},
      };
    });
};

export const deleteAddress = (
  id: string,
  phone: string,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/Adress/${phone}/${id}`, {
    method: "DELETE",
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

export const updateAddress = (
  id: string,
  phone: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/Adresses/${id}`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(phone),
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

export const addInfoProfile = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/Profile`, {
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

export const getProfileInfo = (
  phoneNumber: string,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Client/${phoneNumber}`, {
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

export const getPizzaCatalogue = (): Promise<DataFromFetchType> => {
  return fetch(`${API}/Pizza/Catalogue`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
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

export const getPizzaBySize = (
  name: string,
  size: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/Pizza/${name}/${size}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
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

export const getSolde = (
  data: object,
  token: string
): Promise<DataFromFetchType> => {
  return fetch(`${API}/wallet/sold`, {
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
