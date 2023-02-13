import ListAddress from "../components/ListAddress";
import { API } from "../config/baseApi";
import { user } from "../utils/mock/IngrediantFakeData";

console.log("api", API);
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
  console.log("data ===>", data);
  return fetch(`http://192.168.1.86:3001/Client/sendOtpSms`, {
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
  return fetch(`http://192.168.1.86:3001/Client/validateOtp`, {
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
  return fetch(`http://192.168.1.86:3001/Client/${phoneNumber}/Adresses`, {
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
  return fetch(`http://192.168.1.86:3001/Client/Adress`, {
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

export const deleteAddress = (id: any, phone: any) => {
  console.log(phone, id);
  return fetch(`http://192.168.1.86:3001/Client/Adress/${phone}/${id}`, {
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


export const updateAddress = (id: any, phone: any) => {
  return fetch(`http://192.168.1.86:3001/Client/Adresses/${id}`, {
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

export const addInfoProfile = (data: any) => {
  console.log(data)
  return fetch(`http://192.168.1.86:3001/Client/Profile`, {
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

export const getProfileInfo = (phoneNumber: any) => {
  console.log(phoneNumber)
  return fetch(`http://192.168.1.86:3001/Client/${phoneNumber}`, {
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
  return fetch(`http://192.168.1.86:3001/Pizza/Catalogue`, {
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

export const getPizzaBySize = (name : any , size : any) => {
  return fetch(`http://192.168.1.86:3001/Pizza/${name}/${size}`, {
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



