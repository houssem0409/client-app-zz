import { user } from "../utils/mock/IngrediantFakeData";
import { API } from "../config/baseApi";
export const getUser = () => {
  return fetch(`${API}`, {
    method: "GET",
  })
    .then((response) => {
      return user;
    })
    .catch((err) => {
      return user;
    });
};

export const postPhoneNumber = (data: object) => {
  return fetch(`${API}/Client/sendOtpSms`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      return response.json();
    })
    .catch((error) => {
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const verifCode = (data: object) => {
  return fetch(`${API}/Client/validateOtp`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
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
export const getAddresses = (phoneNumber: any, token: any) => {
  return fetch(`${API}/Client/${phoneNumber}/Adresses`, {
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

export const addAddress = (data: object, token: any) => {
  return fetch(`${API}/Client/Adress`, {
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
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const deleteAddress = (id: string, phone: string, token: any) => {
  return fetch(`${API}/Client/Adress/${phone}/${id}`, {
    method: "DELETE",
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

export const updateAddress = (id: string, phone: object, token: any) => {
  return fetch(`${API}/Client/Adresses/${id}`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(phone),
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

export const addInfoProfile = (data: object, token: any) => {
  console.log(data);
  return fetch(`${API}/Client/Profile`, {
    method: "PATCH",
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
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const getProfileInfo = (phoneNumber: string, token: any) => {
  return fetch(`${API}/Client/${phoneNumber}`, {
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

export const getPizzaCatalogue = () => {
  console.log("====================================");
  console.log(API);
  console.log("====================================API");
  return fetch(`${API}/Pizza/Catalogue`, {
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

export const getPizzaBySize = (name: string, size: string) => {
  return fetch(`${API}/Pizza/${name}/${size}`, {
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

export const getSolde = (data: any, token: any) => {
  return fetch(`${API}/wallet/sold`, {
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
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};

export const cancelOrderStatus = (data: any, token: any, id: any) => {
  return fetch(`${API}/Order/${id}/update-status`, {
    method: "PATCH",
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
      console.log(error);
      return {
        success : false,
        message : "problème de connexion ! "

      }
    });
};
