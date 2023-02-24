import ListAddress from "../components/ListAddress";
import { API } from "../config/baseApi";
import { user } from "../utils/mock/IngrediantFakeData";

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
    .catch((err) => {
      console.log(err);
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
    .catch((err) => {
      console.log(err);
    });
};
export const getAddresses = (phoneNumber: any) => {
  return fetch(`${API}/Client/${phoneNumber}/Adresses`, {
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

export const addAddress = (data: object) => {
  return fetch(`${API}/Client/Adress`, {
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
    .catch((err) => {
      console.log(err);
    });
};

export const deleteAddress = (id: string, phone: string) => {
  return fetch(`${API}/Client/Adress/${phone}/${id}`, {
    method: "DELETE",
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
      console.log(err);
    });
};


export const updateAddress = (id: string, phone: object) => {
  return fetch(`${API}/Client/Adresses/${id}`, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(phone),
  })
    .then((response) => {
      return response.json();
    })
    .catch((err) => {
      console.log(err);
    });
};

export const addInfoProfile = (data: object) => {
  console.log(data)
  return fetch(`${API}/Client/Profile`, {
    method: "PATCH",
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
      console.log(err);
    });
};

export const getProfileInfo = (phoneNumber: string) => {
  return fetch(`${API}/Client/${phoneNumber}`, {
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
      console.log(err);
    });
};


export const getPizzaCatalogue = () => {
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
    .catch((err) => {
      console.log(err);
    });
};

export const getPizzaBySize = (name : string , size : string) => {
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
    .catch((err) => {
      console.log(err);
    });
};



